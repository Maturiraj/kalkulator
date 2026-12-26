import { expect, it } from 'vitest';
import { naDesetinku } from '@/app/kalkulator/bodovanje';
import { PRAGOVI_2025 } from '@/app/kalkulator/pragovi2025';

it('bodovi se ne zaokružuju prema pragu', () => {
  const razlika = (bodovi) => naDesetinku(naDesetinku(bodovi) - 654.3);
  expect([654.1, 654.26, 654.3, 654.2999999999, 654.42].map(razlika)).toEqual([-0.2, -0.1, 0, 0, 0.1]);
});

it('svaki je službeni prag dosegnut točno svojim brojem, a desetinka manje nije', () => {
  const pragovi = Object.values(PRAGOVI_2025).filter(Number.isFinite);
  expect(pragovi.length).toBeGreaterThan(300);
  for (const p of pragovi) {
    expect(naDesetinku(naDesetinku(p) - p)).toBe(0);
    expect(naDesetinku(naDesetinku(p - 0.1) - p)).toBeLessThan(0);
  }
});
