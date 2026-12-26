import { afterEach, expect, it, vi } from 'vitest';
import { pitajAi, porukaGreske } from '@/app/kalkulator/ai';

afterEach(() => vi.unstubAllGlobals());
const tok = (...dijelovi) => new Response(new ReadableStream({ start(c) { dijelovi.forEach((d) => c.enqueue(d)); c.close(); } }));
const dogadaj = (text) => `data: ${JSON.stringify({ type: 'content_block_delta', delta: { text } })}\n\n`;
const pitaj = (odgovor) => { vi.stubGlobal('fetch', async () => odgovor); return pitajAi({ system: null, messages: [] }); };

it('sastavlja odgovor i kad je događaj ili slovo razlomljeno', async () => {
  const bajtovi = new TextEncoder().encode(dogadaj('Šansa ') + dogadaj('raste.'));
  for (const rez of [1, 57, 59, 80, bajtovi.length - 3]) {
    expect(await pitaj(tok(bajtovi.slice(0, rez), bajtovi.slice(rez)))).toBe('Šansa raste.');
  }
});

it('potrošen limit prikazuje poruku poslužitelja, a ostale greške općenitu', async () => {
  const limit = await pitaj(Response.json({ error: 'Potrošio si limit.', code: 'AI_BUDGET_EXCEEDED' }, { status: 429 })).catch(porukaGreske);
  expect(limit).toBe('Potrošio si limit.');
  for (const odgovor of [Response.json({ error: 'interno' }, { status: 503 }), new Response('x', { status: 429 }), tok()]) {
    expect(await pitaj(odgovor).catch((e) => porukaGreske(e))).toMatch(/trenutačno nije dostupan/);
  }
});
