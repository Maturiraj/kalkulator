// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import Calculator from '@/app/kalkulator/page.js?lang.jsx';
import { buildShareUrl, parseShareUrl } from '@/app/kalkulator/poveznica';
import { PRAZNI_REZULTATI } from '@/lib/kalkulatorData';

const plan = vi.hoisted(() => ({ isPaid: true, isPro: true }));
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams(), useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/lib/hooks/useAuth', () => ({ useAuth: () => ({ user: null, ...plan }) }));
vi.mock('@/lib/hooks/usePageTracking', () => ({ usePageTracking: vi.fn() }));

const medicinar = { ...PRAZNI_REZULTATI, prosjek: 4.5, hr: 80, mat: 70, matRazina: 'A', strani: 90, straniRazina: 'A', provjere: { mef: 70 } };
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  localStorage.setItem('maturiraj_onboarded', '1');
  Object.assign(plan, { isPaid: true, isPro: true });
  window.history.replaceState({}, '', '/kalkulator');
});
afterEach(cleanup);

const odaberi = (kljuc) => fireEvent.change(screen.getByLabelText('Bodovi za studij'), { target: { value: kljuc } });

it('prikazuje bodove, prag i razliku za ciljani studij te traži razinu kad je nema', () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  render(<Calculator />);
  odaberi('Medicina_Zagreb');
  expect(screen.getByTestId('cilj-bodovi').textContent).toBe('756');
  expect(screen.getByText('101,7 iznad praga')).toBeTruthy();
  fireEvent.click(within(screen.getByRole('group', { name: 'Razina: Matematika' })).getByText('B osnovna'));
  expect(screen.queryByText(/iznad praga/)).toBeNull();
  expect(screen.getAllByText(/Matematika: potrebna je viša razina/).length).toBeGreaterThan(0);
});

it('bez potvrđene formule kaže da šansu ne računa', () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const view = render(<Calculator />);
  fireEvent.change(view.container.querySelector('.search-input'), { target: { value: 'metalurgija' } });
  const redak = view.container.querySelector('.result-item');
  expect(redak.textContent).toContain('Nepotvrđeno');
  expect(redak.textContent).toContain('šansu ne računamo');
});

it('sve kartice rade s ciljem i bez njega', () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  const view = render(<Calculator />);
  for (const cilj of ['', 'Medicina_Zagreb']) {
    odaberi(cilj);
    for (const kartica of [/Preporuke/, /Vizualizacija/, /Simulacija/, /Pregled/]) fireEvent.click(screen.getByRole('button', { name: kartica }));
    expect(view.container.textContent).not.toMatch(/NaN|undefined/);
  }
});

it('prijemni po dijelovima provodi minimum od 40 % po predmetu', () => {
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  render(<Calculator />);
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

it('besplatni korisnik vidi prag i razliku za jedan studij po izboru, i nakon ponovnog otvaranja', () => {
  Object.assign(plan, { isPaid: false, isPro: false });
  localStorage.setItem('maturix_scores', JSON.stringify(medicinar));
  render(<Calculator />);
  odaberi('Ekonomija_Zagreb');
  expect(screen.queryByText(/iznad praga/)).toBeNull();
  odaberi('Medicina_Zagreb');
  expect(screen.getByTestId('cilj-bodovi').textContent).toBe('756');
  fireEvent.click(screen.getByRole('button', { name: 'Prikaži prag i razliku besplatno' }));
  expect(screen.getByText('101,7 iznad praga')).toBeTruthy();
  cleanup();
  render(<Calculator />);
  expect(screen.getByText('101,7 iznad praga')).toBeTruthy();
  odaberi('Ekonomija_Zagreb');
  expect(screen.queryByText(/iznad praga/)).toBeNull();
  expect(screen.queryByRole('button', { name: 'Prikaži prag i razliku besplatno' })).toBeNull();
  expect(screen.getByRole('button', { name: /Prag i razlika uz plan/ })).toBeTruthy();
  expect(screen.getByText(/iskorišten je za studij Medicina \(Zagreb\)/)).toBeTruthy();
});

it('ne nudi obavijesti koje se ne šalju i briše lokalno spremljen e-mail', () => {
  localStorage.setItem('maturiraj_notif', JSON.stringify([{ email: 'ucenik@example.com' }]));
  const view = render(<Calculator />);
  expect(view.container.querySelector('input[type="email"]')).toBeNull();
  expect(view.container.textContent).not.toContain('Javi mi');
  expect(view.container.textContent).toContain('Ključni datumi 2027.');
  expect(localStorage.getItem('maturiraj_notif')).toBeNull();
});

it('poveznica čuva sve unose, a stare poveznice i ključevi i dalje rade', () => {
  const favoriti = new Set(['Medicina_Zagreb', 'Dizajn za kazalište, film i TV_Osijek']);
  window.history.replaceState({}, '', buildShareUrl(favoriti, medicinar, {}));
  expect(parseShareUrl()).toEqual({ scores: medicinar, favoriti });
  window.history.replaceState({}, '', '/kalkulator?p=4.8&hr=70&m=60&s=80&i1=90&i2=0&n=50&sp=0&pr=80&fav=Pravo_Zagreb,Drvna%20tehnologija_Vinkovci,nepoznat');
  const staro = parseShareUrl();
  expect(staro.scores).toMatchObject({ prosjek: 4.8, mat: 60, matRazina: '', izb1: 90, izb1Predmet: '', provjere: {} });
  expect([...staro.favoriti]).toEqual(['Pravo_Zagreb', 'Drvna tehnologija (stručni)_Vinkovci']);
});
