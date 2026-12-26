import { readFileSync, readdirSync } from 'node:fs';
import { beforeEach, expect, it, vi } from 'vitest';
import { GET, POST } from '@/app/kalkulator/pragovi/route.js';
import { PRAGOVI_2025 } from '@/app/kalkulator/pragovi2025';
import { TierUnavailableError } from '@/lib/billing/tierUnavailable';
import { FORMULE, STUDIJI, studijKey } from '@/app/kalkulator/studiji';

const m = vi.hoisted(() => ({ user: null, prijava: null, tier: 'free', izbor: null, greska: null, claim: vi.fn() }));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: { getUser: async () => ({ data: { user: m.user }, error: m.prijava }) } }) }));
vi.mock('@/lib/billing/subscriptions', () => ({ loadUserTier: async () => { if (m.tier instanceof Error) throw m.tier; return m.tier; } }));
vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: () => ({
  from: () => ({ select: () => ({ eq: (_, id) => ({ maybeSingle: async () => ({ data: m.izbor && id === m.user.id ? { studij_key: m.izbor } : null, error: m.greska }) }) }) }),
  rpc: m.claim,
}) }));

const zahtjev = (tijelo) => new Request('http://localhost/kalkulator/pragovi', { method: 'POST', body: JSON.stringify(tijelo) });
const procitaj = async (r) => ({ status: r.status, ...await r.json() });
const MED = 'Medicina_Zagreb';
const EKO = 'Ekonomija_Zagreb';

beforeEach(() => {
  vi.clearAllMocks();
  Object.assign(m, { user: null, prijava: null, tier: 'free', izbor: null, greska: null });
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

it('bez računa ne dobiva nijedan prag, ni za jedan studij', async () => {
  expect((await procitaj(await GET())).pragovi).toEqual({});
  for (const studij of Object.keys(FORMULE)) {
    const r = await POST(zahtjev({ studij, racun: false }));
    expect(r.status).toBe(401);
    expect(await r.text()).not.toMatch(/\d/);
  }
  expect(m.claim).not.toHaveBeenCalled();
});

it('studij bez potvrđene formule ne troši besplatni izbor', async () => {
  m.user = { id: 'u1' };
  for (const studij of STUDIJI.map(studijKey).filter((k) => !Object.hasOwn(FORMULE, k))) {
    const r = await POST(zahtjev({ studij }));
    expect(r.status).toBe(400);
    expect((await r.json()).error).toContain('nije potrošen');
  }
  expect(m.claim).not.toHaveBeenCalled();
});

it.each(Object.keys(FORMULE))('besplatni izbor radi za %s', async (studij) => {
  m.user = { id: 'u1' };
  expect(await procitaj(await POST(zahtjev({ studij })))).toEqual({ status: 200, svi: false, odabrani: studij, pragovi: { [studij]: PRAGOVI_2025[studij] } });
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

it('nepoznat plan ne troši besplatni izbor, a potvrđeni Standard vrijedi', async () => {
  Object.assign(m, { user: { id: 'u1' }, tier: new TierUnavailableError('test', 'free') });
  expect((await GET()).status).toBe(503);
  expect((await POST(zahtjev({ studij: MED }))).status).toBe(503);
  expect(m.claim).not.toHaveBeenCalled();
  m.tier = new TierUnavailableError('test', 'starter');
  expect((await procitaj(await GET())).svi).toBe(true);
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
