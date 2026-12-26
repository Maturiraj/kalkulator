/** Greška s porukom koju smije vidjeti učenik. */
class PorukaUceniku extends Error {}

/** Pita /api/ai i vraća cijeli tekst. Model bira poslužitelj. */
export async function pitajAi({ system, messages }) {
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, messages }),
  }).catch(() => { throw new PorukaUceniku('Nema veze s poslužiteljem. Provjeri internet i pokušaj ponovno.'); });
  if (!res.ok) {
    const odgovor = await res.json().catch(() => null);
    if ((res.status === 429 || odgovor?.code === 'TIER_UNAVAILABLE') && typeof odgovor?.error === 'string') throw new PorukaUceniku(odgovor.error);
    throw new Error(`/api/ai ${res.status}`);
  }
  const tekst = await procitajTok(res.body);
  if (!tekst.trim()) throw new Error('/api/ai: prazan odgovor');
  return tekst;
}

/** Događaj može stići razlomljen u više dijelova, pa se čeka cijeli redak. */
async function procitajTok(tijelo) {
  const citac = tijelo.getReader();
  const dekoder = new TextDecoder();
  let tekst = '';
  let ostatak = '';
  const dodaj = (redak) => {
    if (!redak.startsWith('data: ')) return;
    try { tekst += JSON.parse(redak.slice(6))?.delta?.text || ''; } catch {}
  };
  for (;;) {
    const { done, value } = await citac.read();
    ostatak += done ? dekoder.decode() : dekoder.decode(value, { stream: true });
    const redci = ostatak.split('\n');
    ostatak = redci.pop();
    redci.forEach(dodaj);
    if (done) break;
  }
  dodaj(ostatak);
  return tekst;
}

export const porukaGreske = (e, zadano = 'AI trenutačno nije dostupan. Pokušaj ponovno za nekoliko trenutaka.') =>
  (e instanceof PorukaUceniku ? e.message : zadano);
