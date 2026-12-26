// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import Calculator from '@/app/kalkulator/page.js?lang.jsx';

const plan = vi.hoisted(() => ({ isPaid: true, isPro: true }));
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams(), useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/lib/hooks/useAuth', () => ({ useAuth: () => ({ user: null, ...plan }) }));
vi.mock('@/lib/hooks/usePageTracking', () => ({ usePageTracking: vi.fn() }));

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  localStorage.setItem('maturiraj_onboarded', '1');
  window.history.replaceState({}, '', '/kalkulator');
});
afterEach(cleanup);

const gumbi = (view) => [...view.container.querySelectorAll('.compare-btn')];
const odaberiSve = (view, n) => { for (let i = 0; i < n; i++) fireEvent.click(gumbi(view)[i]); };
const odabrano = (view) => gumbi(view).filter((g) => g.classList.contains('in-compare')).length;

it.each([
  ['Pro', { isPaid: true, isPro: true }, 4],
  ['Standard', { isPaid: true, isPro: false }, 2],
  ['gost ili besplatan', { isPaid: false, isPro: false }, 0],
])('%s: usporedba staje na granici plana', (_, p, najvise) => {
  Object.assign(plan, p);
  const view = render(<Calculator />);
  odaberiSve(view, 5);
  expect(odabrano(view)).toBe(najvise);
  expect(gumbi(view)[4].disabled).toBe(true);
});

it('kad plan padne ispod broja odabranih, prikazuje samo dopušteno', () => {
  Object.assign(plan, { isPaid: true, isPro: true });
  const view = render(<Calculator />);
  odaberiSve(view, 4);
  fireEvent.click(screen.getByRole('button', { name: /Usporedi 4 studija/ }));
  Object.assign(plan, { isPro: false });
  view.rerender(<Calculator />);
  expect(view.container.querySelectorAll('.compare-col').length).toBe(2);
  expect(odabrano(view)).toBe(2);
});
