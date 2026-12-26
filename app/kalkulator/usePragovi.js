'use client';

import { useCallback, useEffect, useState } from 'react';
import { FORMULE, GODINA_PRAGA } from './studiji';

const RUTA = '/kalkulator/pragovi';
const LS_BESPLATNI = 'maturix_besplatni_studij';
const LS_PRAG = `maturix_besplatni_prag_${GODINA_PRAGA}`;
const PRAZNO = { svi: false, odabrani: null, pragovi: {} };

async function zatrazi(init) {
  const res = await fetch(RUTA, { cache: 'no-store', ...init });
  const tijelo = await res.json().catch(() => null);
  if (!res.ok || !tijelo?.pragovi) throw new Error(tijelo?.error || 'Pragovi se trenutačno ne mogu učitati. Pokušaj ponovno.');
  return tijelo;
}
const odaberi = (studij, racun) => zatrazi({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ studij, racun }) });

function citaj(kljuc) {
  try { return JSON.parse(localStorage.getItem(kljuc) || 'null'); } catch { return null; }
}
function zapamtiGosta({ odabrani, pragovi }) {
  try {
    localStorage.setItem(LS_BESPLATNI, JSON.stringify(odabrani));
    localStorage.setItem(LS_PRAG, JSON.stringify(pragovi));
  } catch {}
}

/** Gost svoj studij pamti u pregledniku, da ponovno otvaranje ne traži novi zahtjev. */
async function ucitajGosta() {
  const studij = citaj(LS_BESPLATNI);
  if (typeof studij !== 'string' || !Object.hasOwn(FORMULE, studij)) return PRAZNO;
  const prag = citaj(LS_PRAG)?.[studij];
  if (Number.isFinite(prag)) return { svi: false, odabrani: studij, pragovi: { [studij]: prag } };
  const novo = await odaberi(studij, false);
  zapamtiGosta(novo);
  return novo;
}

/** Pragovi koje poslužitelj šalje za trenutačni račun i plan. */
export function usePragovi({ userId, isPaid, spremno }) {
  const [stanje, setStanje] = useState({ ...PRAZNO, za: null, greska: null });
  const [pokusaj, setPokusaj] = useState(0);
  // Promjena računa ili plana odmah skriva pragove prethodnog.
  const za = spremno ? `${userId ?? 'gost'}:${!!isPaid}:${pokusaj}` : null;

  useEffect(() => {
    if (!za) return;
    let aktivno = true;
    (userId ? zatrazi() : ucitajGosta())
      .then((d) => { if (aktivno) setStanje({ ...d, za, greska: null }); })
      .catch((e) => { if (aktivno) setStanje({ ...PRAZNO, za, greska: e.message }); });
    return () => { aktivno = false; };
  }, [za, userId]);

  const potvrdi = useCallback(async (studij) => {
    try {
      const d = await odaberi(studij, !!userId);
      if (!userId) zapamtiGosta(d);
      setStanje((s) => (s.za === za ? { ...d, za, greska: null } : s));
    } catch (e) {
      setStanje((s) => (s.za === za ? { ...s, greska: e.message } : s));
    }
  }, [za, userId]);

  const ucitava = stanje.za !== za || za === null;
  return {
    ...(ucitava ? { ...PRAZNO, greska: null } : stanje),
    ucitava, potvrdi, ponovi: () => setPokusaj((n) => n + 1),
  };
}
