import { readFileSync, readdirSync } from 'node:fs';
import { beforeEach, expect, it, vi } from 'vitest';
import { GET, POST } from '@/app/kalkulator/pragovi/route.js';
import { PRAGOVI_2025 } from '@/app/kalkulator/pragovi2025';
import { STUDIJI, studijKey } from '@/app/kalkulator/studiji';

const m = vi.hoisted(() => ({ user: null, prijava: null, tier: 'free', izbor: null, greska: null, limit: vi.fn(), claim: vi.fn() }));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: { getUser: async () => ({ data: { user: m.user }, error: m.prijava }) } }) }));
vi.mock('@/lib/billing/subscriptions', () => ({ getUserTier: async () => m.tier }));
vi.mock('@/lib/rate-limit', () => ({ checkRateLimitByKey: m.limit }));
vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: () => ({
  from: () => ({ select: () => ({ eq: (_, id) => ({ maybeSingle: async () => ({ data: m.izbor && id === m.user.id ? { studij_key: m.izbor } : null, error: m.greska }) }) }) }),
  rpc: m.claim,
}) }));

const zahtjev = (tijelo) => new Request('http://localhost/kalkulator/pragovi', { method: 'POST', headers: { 'x-real-ip': '1.2.3.4' }, body: JSON.stringify(tijelo && { racun: !!m.user, ...tijelo }) });
const procitaj = async (r) => ({ status: r.status, ...await r.json() });
const MED = 'Medicina_Zagreb';
const EKO = 'Ekonomija_Zagreb';

beforeEach(() => {
  vi.clearAllMocks();
  Object.assign(m, { user: null, prijava: null, tier: 'free', izbor: null, greska: null });
  m.limit.mockResolvedValue({ limited: false, retryAfterSec: 0 });
  m.claim.mockImplementation(async (_, a) => ({ data: (m.izbor ??= a.p_studij_key), error: null }));
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

it.each(['starter', 'pro'])('%s dobiva sve pragove', async (tier) => {
  Object.assign(m, { user: { id: 'u1' }, tier });
  const r = await GET();
  expect(r.headers.get('cache-control')).toBe('private, no-store');
  expect(await procitaj(r)).toEqual({ status: 200, svi: true, odabrani: null, pragovi: PRAGOVI_2025 });
  await POST(zahtjev({ studij: MED }));
  expect(m.claim).not.toHaveBeenCalled();
});

it('bez plana dobiva samo odabrani studij, a drugi zahtjev ga ne mijenja', async () => {
  m.user = { id: 'u1' };
  expect(await procitaj(await GET())).toEqual({ status: 200, svi: false, odabrani: null, pragovi: {} });
  const prvi = { status: 200, svi: false, odabrani: MED, pragovi: { [MED]: 654.3 } };
  expect(await procitaj(await POST(zahtjev({ studij: MED, user_id: 'drugi' })))).toEqual(prvi);
  expect(m.claim).toHaveBeenCalledWith('claim_free_study', { p_user_id: 'u1', p_studij_key: MED });
  expect(await procitaj(await POST(zahtjev({ studij: EKO })))).toEqual(prvi);
  expect(await procitaj(await GET())).toEqual(prvi);
});

it('gost dobiva traženi studij uz ograničenje, a popis nikad', async () => {
  expect((await procitaj(await GET())).pragovi).toEqual({});
  expect((await procitaj(await POST(zahtjev({ studij: MED })))).pragovi).toEqual({ [MED]: 654.3 });
  expect(m.limit).toHaveBeenCalledWith(expect.any(String), 'kalkulator-pragovi', 1000);
  expect(m.claim).not.toHaveBeenCalled();
  m.limit.mockResolvedValue({ limited: true, retryAfterSec: 1 });
  const r = await POST(zahtjev({ studij: MED }));
  expect([r.status, r.headers.get('retry-after'), (await r.json()).pragovi]).toEqual([429, '1', undefined]);
});

it.each([null, {}, { studij: 5 }, { studij: 'nema' }, { studij: '__proto__' }, { studij: 'Metalurgija_Sisak' }])('odbija %j', async (tijelo) => {
  m.user = { id: 'u1' };
  expect((await POST(zahtjev(tijelo))).status).toBe(400);
  expect(m.claim).not.toHaveBeenCalled();
});

it('greška baze ne otključava prag', async () => {
  m.user = { id: 'u1' };
  m.greska = { message: 'x' };
  expect((await GET()).status).toBe(503);
  m.claim.mockResolvedValue({ data: null, error: null });
  expect((await POST(zahtjev({ studij: MED }))).status).toBe(503);
});

it('svaki studij ima prag, a javni popis i klijentske datoteke ga ne sadrže', () => {
  expect(STUDIJI.map(studijKey).sort()).toEqual(Object.keys(PRAGOVI_2025).sort());
  expect(STUDIJI.filter((s) => 'prag' in s)).toEqual([]);
  const mapa = `${process.cwd()}/app/kalkulator`;
  for (const f of readdirSync(mapa).filter((f) => /\.jsx?$/.test(f) && f !== 'pragovi2025.js')) {
    expect(readFileSync(`${mapa}/${f}`, 'utf8'), f).not.toMatch(/from ['"][^'"]*(pragovi2025|kalkulatorData)/);
  }
});

it('trajni izbor ne nastaje iz prikaza za gosta, ni obrnuto', async () => {
  m.user = { id: 'u1' };
  for (const racun of [false, undefined, 'da']) expect((await POST(zahtjev({ studij: MED, racun }))).status).toBeGreaterThanOrEqual(400);
  expect(m.claim).not.toHaveBeenCalled();
  m.user = null;
  expect((await POST(zahtjev({ studij: MED, racun: true }))).status).toBe(409);
});

it('kvar provjere prijave nije gost, a istekla prijava jest', async () => {
  m.prijava = { name: 'AuthRetryableFetchError', status: 0 };
  expect((await GET()).status).toBe(503);
  expect((await POST(zahtjev({ studij: MED }))).status).toBe(503);
  for (const g of [{ name: 'AuthSessionMissingError', status: 400 }, { name: 'AuthApiError', status: 403 }]) {
    m.prijava = g;
    expect((await GET()).status).toBe(200);
  }
});
