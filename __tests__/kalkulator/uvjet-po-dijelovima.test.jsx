// @vitest-environment happy-dom
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { UnosMature } from '@/app/kalkulator/Izracun.jsx';
import { PRAZNI_REZULTATI } from '@/lib/kalkulatorData';

afterEach(cleanup);

it('uz ukupni postotak upozorava na minimum po dijelovima samo gdje postoji', () => {
  render(<UnosMature scores={PRAZNI_REZULTATI} setScore={() => {}} glasovniGumb={() => null} />);
  expect(screen.getByText(/uvjet po dijelovima: Biologija najmanje 80 od 200, Kemija/)).toBeTruthy();
  for (const provjera of ['af', 'kif', 'trener']) {
    fireEvent.change(screen.getByLabelText('Dodatna provjera'), { target: { value: provjera } });
    expect(screen.queryByText(/uvjet po dijelovima/)).toBeNull();
  }
});
