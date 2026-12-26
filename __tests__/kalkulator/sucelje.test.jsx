// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render as prikaz, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import Calculator from '@/app/kalkulator/page.js?lang.jsx';
import { buildShareUrl, parseShareUrl } from '@/app/kalkulator/poveznica';
import { PRAZNI_REZULTATI } from '@/app/kalkulator/studiji';
import { PRAGOVI_2025 } from '@/app/kalkulator/pragovi2025';

const plan = vi.hoisted(() => ({ isPaid: true, isPro: true, user: { id: 'u1' } }));
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams(), useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/lib/hooks/useAuth', () => ({ useAuth: () => plan }));
vi.mock('@/lib/hooks/usePageTracking', () => ({ usePageTracking: vi.fn() }));

const medicinar = { ...PRAZNI_REZULTATI, prosjek: 4.5, hr: 80, mat: 70, matRazina: 'A', strani: 90, straniRazina: 'A', provjere: { mef: 70 } };
// Zamjena za /kalkulator/pragovi; pravila same rute provjerava pragovi.test.js.
let posluzitelj;
const render = async (e) => {
  const view = prikaz(e);
  await waitFor(() => expect(view.container.textContent).not.toMatch(/učitavam pragove/));
  return view;
};
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  localStorage.setItem('maturiraj_onboarded', '1');
  Object.assign(plan, { isPaid: true, isPro: true, user: { id: 'u1' } });
  posluzitelj = { racun: null, kvar: false };
  vi.stubGlobal('fetch', vi.fn(async (_, init) => {
    if (posluzitelj.kvar) return new Response('{}', { status: 503 });
    if (plan.isPaid) return Response.json({ svi: true, odabrani: null, pragovi: PRAGOVI_2025 });
    const trazen = init?.method === 'POST' ? JSON.parse(init.body).studij : null;
    if (trazen) posluzitelj.racun ??= trazen;
    const odabrani = posluzitelj.racun;
    return Response.json({ svi: false, odabrani, pragovi: odabrani ? { [odabrani]: PRAGOVI_2025[odabrani] } : {} });
  }));
  window.history.replaceState({}, '', '/kalkulator');
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

const odaberi = (kljuc) => fireEvent.change(screen.getByLabelText('Bodovi za studij'), { target: { value: kljuc } });

it('prikazuje bodove, prag i razliku za ciljani studij te traži razinu kad je nema', async () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.getByTestId('cilj-bodovi').textContent).toBe('756');
  expect(screen.getByText('101,7 iznad praga')).toBeTruthy();
  fireEvent.click(within(screen.getByRole('group', { name: 'Razina: Matematika' })).getByText('B osnovna'));
  expect(screen.queryByText(/iznad praga/)).toBeNull();
  expect(screen.getAllByText(/Matematika: potrebna je viša razina/).length).toBeGreaterThan(0);
});

it('bez potvrđene formule kaže da šansu ne računa', async () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const view = await render(<Calculator />);
  fireEvent.change(view.container.querySelector('.search-input'), { target: { value: 'metalurgija' } });
  const redak = view.container.querySelector('.result-item');
  expect(redak.textContent).toContain('Nepotvrđeno');
  expect(redak.textContent).toContain('šansu ne računamo');
});

it('sve kartice rade s ciljem i bez njega', async () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const view = await render(<Calculator />);
  for (const cilj of ['', 'Medicina_Zagreb']) {
    odaberi(cilj);
    for (const kartica of [/Preporuke/, /Vizualizacija/, /Simulacija/, /Pregled/]) fireEvent.click(within(view.container.querySelector('.main-tabs')).getByRole('button', { name: kartica }));
    expect(view.container.textContent).not.toMatch(/NaN|undefined/);
  }
});

it('prijemni po dijelovima provodi minimum od 40 % po predmetu', async () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  await render(<Calculator />);
  fireEvent.click(screen.getByRole('button', { name: /Upiši prijemni po dijelovima/ }));
  const upisi = (naziv, v) => fireEvent.change(screen.getByLabelText(new RegExp(`^${naziv}`)), { target: { value: v } });
  const prozor = within(screen.getByRole('dialog', { name: 'Prijemni kalkulator' }));
  upisi('Biologija', '180'); upisi('Kemija', '180');
  expect(prozor.getByText(/Za šansu još unesi/)).toBeTruthy();
  upisi('Fizika', '70');
  expect(prozor.getByText(/Ispod minimuma od 40 %: Fizika/)).toBeTruthy();
  upisi('Fizika', '90');
  expect(prozor.getByText('786')).toBeTruthy();
  fireEvent.click(prozor.getByRole('button', { name: 'Upiši rezultat u glavni obrazac' }));
  expect(JSON.parse(localStorage.getItem('maturix_scores')).provjere.mef).toBe(75);
});

const odaberiBesplatno = async () => {
  fireEvent.click(screen.getByRole('button', { name: 'Prikaži prag i razliku besplatno' }));
  expect(screen.queryByText(/iznad praga/)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Potvrdi studij' }));
  expect(await screen.findByText('101,7 iznad praga')).toBeTruthy();
};

it('gost vidi bodove, a za prag se registrira i vraća na isti studij', async () => {
  Object.assign(plan, { isPaid: false, isPro: false, user: null });
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  localStorage.setItem('maturix_besplatni_studij', '"Medicina_Zagreb"');
  const { container } = await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.getByTestId('cilj-bodovi').textContent).toBe('756');
  expect(container.querySelector('.total-box').textContent).not.toMatch(/654|iznad praga|nedostaje ti/);
  expect(fetch).not.toHaveBeenCalled();
  const kamo = new URL(screen.getByRole('link', { name: 'Prijavi se ili registriraj za prag' }).href);
  expect(kamo.searchParams.get('nacin')).toBe('registracija');
  expect(kamo.pathname).toBe('/prijava');
  // Povratak u drugom pregledniku: studij dolazi iz adrese i ne ostaje u njoj.
  cleanup(); localStorage.removeItem('maturix_cilj');
  window.history.replaceState({}, '', kamo.searchParams.get('redirect'));
  plan.user = { id: 'u1' };
  await render(<Calculator />);
  expect(screen.getByLabelText('Bodovi za studij').value).toBe('Medicina_Zagreb');
  expect(window.location.search).toBe('');
  expect(screen.getByRole('button', { name: 'Prikaži prag i razliku besplatno' })).toBeTruthy();
});

it('bez plana: prag jednog studija uz potvrdu, i nakon ponovnog otvaranja', async () => {
  Object.assign(plan, { isPaid: false, isPro: false });
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  fireEvent.click(screen.getByRole('button', { name: 'Prikaži prag i razliku besplatno' }));
  fireEvent.click(screen.getByRole('button', { name: 'Odustani' }));
  expect(fetch.mock.calls.filter(([, i]) => i?.method === 'POST')).toHaveLength(0);
  await odaberiBesplatno();
  cleanup();
  await render(<Calculator />);
  expect(screen.getByText('101,7 iznad praga')).toBeTruthy();
  odaberi('Ekonomija_Zagreb');
  expect(screen.queryByText(/iznad praga/)).toBeNull();
  expect(screen.getByRole('button', { name: /Prag i razlika uz Standard ili Pro/ })).toBeTruthy();
  expect(screen.getByText(/iskorišten je za studij Medicina \(Zagreb\)/)).toBeTruthy();
});

it('uz račun vrijedi raniji izbor, i nakon brisanja podataka preglednika', async () => {
  Object.assign(plan, { isPaid: false, isPro: false });
  posluzitelj.racun = 'Ekonomija_Zagreb';
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.queryByRole('button', { name: 'Prikaži prag i razliku besplatno' })).toBeNull();
  expect(screen.getByText(/iskorišten je za studij Ekonomija/)).toBeTruthy();
});

it('bez plana popis je neutralan: bez praga, razlike, šanse i usporedbe', async () => {
  Object.assign(plan, { isPaid: false, isPro: false });
  posluzitelj.racun = 'Medicina_Zagreb';
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const { container } = await render(<Calculator />);
  const popis = container.querySelector('.results-scroll');
  expect(popis.querySelectorAll('.result-item')).toHaveLength(50);
  expect(popis.querySelector('.result-prag, .diff-text, .compare-btn, .chance-high, .chance-mid')).toBeNull();
  expect(popis.textContent).not.toMatch(/prag|šansa|\d{3}/i);
  expect(screen.queryByRole('button', { name: 'Po pragu' })).toBeNull();
  expect(screen.queryByRole('button', { name: /Dobra šansa/ })).toBeNull();
});

it('popis se crta po 50 studija, a novi filtar kreće od početka', async () => {
  const { container } = await render(<Calculator />);
  const redaka = () => container.querySelectorAll('.result-item').length;
  const trazi = (v) => fireEvent.change(container.querySelector('.search-input'), { target: { value: v } });
  expect(redaka()).toBe(50);
  fireEvent.click(screen.getByRole('button', { name: 'Prikaži još 50' }));
  expect(redaka()).toBe(100);
  trazi('metalurgija');
  expect(redaka()).toBeGreaterThan(0);
  expect(screen.queryByRole('button', { name: /Prikaži još/ })).toBeNull();
  trazi('');
  expect(redaka()).toBe(50);
});

it('usporedba planova odgovara stvarnim pravima', async () => {
  Object.assign(plan, { isPaid: false, isPro: false });
  await render(<Calculator />);
  fireEvent.click(screen.getByRole('button', { name: /Simulacija/ }));
  const redak = (naziv) => within(screen.getByRole('dialog', { name: 'Usporedi planove' })).getByRole('row', { name: new RegExp(naziv) }).textContent;
  expect(redak('Prag i razlika')).toBe('Prag i razlika, uz račun1 studijsvisvi');
  expect(redak('Usporedba do 3')).toBe('Usporedba do 3 studija—ne✓da✓da');
  expect(redak('Simulacija')).toBe('Simulacija bodova—ne—ne✓da');
});

it('kvar poslužitelja javlja i nudi ponovni pokušaj', async () => {
  posluzitelj.kvar = true;
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.getAllByRole('alert').length).toBeGreaterThan(0);
  posluzitelj.kvar = false;
  fireEvent.click(screen.getAllByRole('button', { name: 'Pokušaj ponovno' })[0]);
  expect(await screen.findByText('101,7 iznad praga')).toBeTruthy();
});

it('pogreška uz plan ne nudi besplatni izbor, a kartice rade i bez pragova', async () => {
  posluzitelj.kvar = true;
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const { container } = await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.queryByRole('button', { name: 'Prikaži prag i razliku besplatno' })).toBeNull();
  for (const kartica of [/Preporuke/, /Vizualizacija/, /Simulacija/, /Pregled/]) {
    fireEvent.click(within(container.querySelector('.main-tabs')).getByRole('button', { name: kartica }));
    expect(container.textContent).not.toMatch(/NaN|undefined/);
    expect(container.textContent).toContain('Bez pragova nema razlike ni šanse');
  }
});

it('promjena računa ne prenosi prag, ni kad raniji odgovor kasni', async () => {
  Object.assign(plan, { isPaid: false, isPro: false });
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  localStorage.setItem('maturix_cilj', '"Medicina_Zagreb"');
  let kasni;
  fetch.mockImplementationOnce(() => new Promise((ok) => { kasni = ok; }));
  const view = prikaz(<Calculator />);
  await waitFor(() => expect(kasni).toBeTruthy());
  plan.user = { id: 'u2' };
  view.rerender(<Calculator />);
  await screen.findByRole('button', { name: 'Prikaži prag i razliku besplatno' });
  kasni(Response.json({ svi: false, odabrani: 'Medicina_Zagreb', pragovi: { Medicina_Zagreb: 654.3 } }));
  await new Promise((ok) => setTimeout(ok, 0));
  expect(screen.queryByText(/iznad praga/)).toBeNull();
});

it('odjavom nestaju pragovi prethodnog računa', async () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const view = await render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.getByText('101,7 iznad praga')).toBeTruthy();
  fireEvent.click(view.container.querySelector('.result-item'));
  expect(screen.getByRole('dialog')).toBeTruthy();
  Object.assign(plan, { isPaid: false, isPro: false, user: null });
  view.rerender(<Calculator />);
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.queryByText(/iznad praga/)).toBeNull();
});

it('ne nudi obavijesti koje se ne šalju i briše lokalno spremljen e-mail', async () => {
  localStorage.setItem('maturiraj_notif', JSON.stringify([{ email: 'ucenik@example.com' }]));
  const view = await render(<Calculator />);
  expect(view.container.querySelector('input[type="email"]')).toBeNull();
  expect(view.container.textContent).not.toContain('Javi mi');
  expect(view.container.textContent).toContain('Ključni datumi 2027.');
  expect(localStorage.getItem('maturiraj_notif')).toBeNull();
});

it('poveznica čuva sve unose, a stare poveznice i ključevi i dalje rade', async () => {
  const favoriti = new Set(['Medicina_Zagreb', 'Dizajn za kazalište, film i TV_Osijek']);
  window.history.replaceState({}, '', buildShareUrl(favoriti, medicinar, {}));
  expect(parseShareUrl()).toEqual({ scores: medicinar, favoriti });
  window.history.replaceState({}, '', '/kalkulator?p=4.8&hr=70&m=60&s=80&i1=90&i2=0&n=50&sp=0&pr=80&fav=Pravo_Zagreb,Drvna%20tehnologija_Vinkovci,nepoznat');
  const staro = parseShareUrl();
  expect(staro.scores).toMatchObject({ prosjek: 4.8, mat: 60, matRazina: '', izb1: 90, izb1Predmet: '', provjere: {} });
  expect([...staro.favoriti]).toEqual(['Pravo_Zagreb', 'Drvna tehnologija (stručni)_Vinkovci']);
});
