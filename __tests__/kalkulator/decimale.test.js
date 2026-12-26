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

it('zbroj na granici desetinke ne gubi je zbog ostataka računanja', () => {
  expect(naDesetinku(586.3499999999999)).toBe(586.3);
  expect(naDesetinku(586.3999999999999)).toBe(586.4);
  let x = 7;
  const slucajno = (n) => (x = (x * 48271) % 2147483647) % n;
  for (let i = 0; i < 20000; i++) {
    // Postoci na dvije decimale kao cijeli brojevi daju točan zbroj bez ostataka.
    const dijelovi = [160, 80, 80, 600].map((max) => [slucajno(10001), max]);
    const tocno = dijelovi.reduce((z, [p, max]) => z + p * max, 0);
    expect(naDesetinku(dijelovi.reduce((z, [p, max]) => z + (p / 100 / 100) * max, 0))).toBe(Math.floor(tocno / 1000) / 10);
  }
});
