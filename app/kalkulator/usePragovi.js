'use client';

import { useCallback, useEffect, useState } from 'react';

const RUTA = '/kalkulator/pragovi';
const PRAZNO = { svi: false, odabrani: null, pragovi: {} };

async function zatrazi(init) {
  const res = await fetch(RUTA, { cache: 'no-store', ...init });
  const tijelo = await res.json().catch(() => null);
  if (!res.ok || !tijelo?.pragovi) throw new Error(tijelo?.error || 'Pragovi se trenutačno ne mogu učitati. Pokušaj ponovno.');
  return tijelo;
}

/** Pragovi koje poslužitelj šalje za trenutačni račun i plan. Bez računa pragova nema. */
export function usePragovi({ userId, isPaid, spremno }) {
  const [stanje, setStanje] = useState({ ...PRAZNO, za: null, greska: null });
  const [pokusaj, setPokusaj] = useState(0);
  // Promjena računa ili plana odmah skriva pragove prethodnog.
  const za = spremno && userId ? `${userId}:${!!isPaid}:${pokusaj}` : null;

  useEffect(() => {
    if (!za) return;
    let aktivno = true;
    zatrazi()
      .then((d) => { if (aktivno) setStanje({ ...d, za, greska: null }); })
      .catch((e) => { if (aktivno) setStanje({ ...PRAZNO, za, greska: e.message }); });
    return () => { aktivno = false; };
  }, [za]);

  const potvrdi = useCallback(async (studij) => {
    try {
      const d = await zatrazi({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ studij }) });
      setStanje((s) => (s.za === za ? { ...d, za, greska: null } : s));
    } catch (e) {
      setStanje((s) => (s.za === za ? { ...s, greska: e.message } : s));
    }
  }, [za]);

  const vrijedi = za !== null && stanje.za === za;
  return {
    ...(vrijedi ? stanje : { ...PRAZNO, greska: null }),
    ucitava: !spremno || (za !== null && !vrijedi),
    potvrdi, ponovi: () => setPokusaj((n) => n + 1),
  };
}
