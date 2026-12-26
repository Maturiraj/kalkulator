import { describe, expect, it } from 'vitest';
import {
  FORMULE, IZBORNI_PREDMETI, IZVORI, PROVJERE, GRADOVI, POLJA, POTVRDENI_STUDIJI, STARI_KLJUCEVI, STUDIJI_2025,
  chanceLabel, getChance, izracunaj, najviseBodova, normalizirajRezultate, ocijeniStudij, studijKey,
} from '@/lib/kalkulatorData';

const studij = (k) => STUDIJI_2025.find((s) => studijKey(s) === k);
const provjereNaMaksimumu = Object.fromEntries(Object.keys(PROVJERE).map((k) => [k, 100]));
const osnova = { prosjek: 5, hr: 100, mat: 100, matRazina: 'A', strani: 100, straniRazina: 'A', ocjeneMature: 5, provjere: provjereNaMaksimumu };

describe('popis studija', () => {
  it('nema dvostrukih studija, a svako polje je ispunjeno', () => {
    const kljucevi = STUDIJI_2025.map(studijKey);
    expect(kljucevi.filter((k, i) => kljucevi.indexOf(k) !== i)).toEqual([]);
    for (const s of STUDIJI_2025) {
      expect(s.prag, studijKey(s)).toBeGreaterThan(0);
      expect(s.prag, studijKey(s)).toBeLessThanOrEqual(1000);
      expect(GRADOVI).toContain(s.grad);
      expect(POLJA).toContain(s.polje);
    }
  });

  it('drvna tehnologija u Vinkovcima je samo jednom, a stari ključevi vode na postojeće studije', () => {
    expect(STUDIJI_2025.filter((s) => s.grad === 'Vinkovci')).toHaveLength(1);
    for (const [stari, novi] of Object.entries(STARI_KLJUCEVI)) {
      expect(studij(stari), stari).toBeUndefined();
      expect(studij(novi), novi).toBeDefined();
    }
  });
});

describe('formule', () => {
  it.each(Object.keys(FORMULE))('%s: prag je dostižan, izvor i pravila su potpuni', (k) => {
    const f = FORMULE[k];
    expect(studij(k), 'formula bez studija').toBeDefined();
    expect(f.izvori.length).toBeGreaterThan(0);
    for (const i of f.izvori) expect(IZVORI[i]).toMatchObject({ url: expect.stringMatching(/^https?:/), provjereno: expect.stringMatching(/^\d{4}-\d\d-\d\d$/) });
    for (const i of f.izborni) for (const p of i.predmeti) expect(IZBORNI_PREDMETI).toHaveProperty(p);
    if (f.provjera) expect(PROVJERE).toHaveProperty(f.provjera);

    // Najveći mogući zbroj doista se može unijeti i nije manji od praga.
    const izborni = {};
    f.izborni.forEach((i, n) => { izborni[`izb${n + 1}`] = 100; izborni[`izb${n + 1}Predmet`] = i.predmeti[0]; });
    const r = izracunaj({ ...osnova, ...izborni }, k);
    expect(r.status).toBe('ok');
    expect(r.bodovi).toBe(najviseBodova(k));
    expect(r.najvise + (f.postignuca ?? 0)).toBeLessThanOrEqual(1050);
    expect(r.najvise).toBeGreaterThanOrEqual(900);
    expect(studij(k).prag).toBeLessThanOrEqual(r.najvise);
  });

  it('dijelovi prijemnih zbrajaju se u najveći broj bodova provjere', () => {
    for (const p of Object.values(PROVJERE)) {
      if (p.dijelovi) expect(p.dijelovi.reduce((z, d) => z + d.max, 0)).toBe(p.max);
      expect(p.prag).toBeLessThan(p.max);
    }
  });
});

describe('izračun', () => {
  const ucenik = { ...osnova, prosjek: 4.5, hr: 80, mat: 70, strani: 90, provjere: { mef: 70 } };

  it('Medicina Zagreb: 144 + 64 + 56 + 72 + 420 = 756', () => {
    const m = ocijeniStudij(studij('Medicina_Zagreb'), ucenik);
    expect(m.mojiBodovi).toBe(756);
    expect(m.diff).toBe(101.7);
    expect(m.chance).toBe('high');
  });

  it('FER koristi primjere iz natječaja: prosjek 3,70 nosi 80 × 0,74 po razredu, fizika 60 % nosi 144', () => {
    const r = izracunaj({ ...osnova, prosjek: 3.7, izb1: 60, izb1Predmet: 'fizika' }, 'Elektrotehnika i IT i Računarstvo_Zagreb');
    expect(r.dijelovi[0].bodovi).toBeCloseTo(4 * 59.2);
    expect(r.dijelovi.find((d) => d.naziv === 'Fizika').bodovi).toBeCloseTo(144);
  });

  it('viša razina vrijedi 1,6 puta više kad razina nije propisana', () => {
    const bod = (matRazina) => izracunaj({ ...osnova, mat: 80, matRazina }, 'Ekonomija_Zagreb').dijelovi.find((d) => d.naziv === 'Matematika').bodovi;
    expect(bod('A')).toBe(80);
    expect(bod('A') / bod('B')).toBeCloseTo(1.6);
  });

  it('osnovna razina ne zadovoljava kad je propisana viša', () => {
    const r = ocijeniStudij(studij('Medicina_Zagreb'), { ...ucenik, matRazina: 'B' });
    expect(r.izracun.status).toBe('uvjet');
    expect(r.diff).toBeNull();
    expect(r.chance).toBe('none');
  });

  it('prijemni ispod razredbenog praga nije uspjeh ni uz dovoljno bodova', () => {
    const r = izracunaj({ ...osnova, provjere: { mef: 50 } }, 'Medicina_Zagreb');
    expect(r.bodovi).toBe(700);
    expect(r.status).toBe('uvjet');
    expect(izracunaj({ ...osnova, provjere: { mef: 51 } }, 'Medicina_Zagreb').status).toBe('ok');
  });

  it('bez obveznog podatka ne daje šansu, a neobvezni predmet ne blokira', () => {
    const bezKemije = ocijeniStudij(studij('Farmacija_Zagreb'), { ...osnova, izb1: 90, izb1Predmet: 'biologija' });
    expect(bezKemije.izracun.nedostaje).toEqual(['Kemija']);
    expect(bezKemije.chance).toBe('unknown');
    expect(izracunaj({ ...osnova, izb1: 90, izb1Predmet: 'kemija' }, 'Farmacija_Zagreb').status).toBe('ok');
    expect(izracunaj({ ...osnova, provjere: {} }, 'Medicina_Zagreb').nedostaje).toEqual(['Prijemni ispit MEF-a']);
  });

  it('računa samo najbolji od ponuđenih predmeta, i dva puta isti predmet samo jednom', () => {
    const vet = (r) => izracunaj({ ...osnova, ...r }, 'Veterinarska medicina_Zagreb').dijelovi.at(-1).bodovi;
    expect(vet({ izb1: 60, izb1Predmet: 'kemija', izb2: 80, izb2Predmet: 'biologija' })).toBeCloseTo(240);
    expect(vet({ izb1: 60, izb1Predmet: 'kemija', izb2: 80, izb2Predmet: 'kemija' })).toBeCloseTo(240);
  });

  it('studij bez potvrđene formule nema bodova ni šanse', () => {
    const r = ocijeniStudij(studij('Medicina_Rijeka'), osnova);
    expect(r).toMatchObject({ mojiBodovi: null, diff: null, chance: 'unknown' });
    expect(chanceLabel(r.chance, r.izracun.status)).toBe('Nepotvrđeno');
    expect(izracunaj(osnova, 'toString').status).toBe('nepotvrdeno');
    expect(getChance(null, 500)).toBe('unknown');
  });

  it('stari spremljeni rezultati bez razine i predmeta traže dopunu', () => {
    const r = normalizirajRezultate({ prosjek: 4.8, hr: 70, mat: 60, strani: 80, izb1: 90, izb2: 0, natjecanja: 50, sport: 60, prijemni: 80 });
    expect(r).toMatchObject({ prosjek: 4.8, izb1: 90, izb1Predmet: '', matRazina: '', provjere: {} });
    expect(izracunaj(r, 'Medicina_Zagreb').status).toBe('nedostaje');
    expect(normalizirajRezultate({ hr: 'x', mat: 500, provjere: { mef: 900 } })).toMatchObject({ hr: 0, mat: 100, provjere: { mef: 100 } });
  });

  it('ima potvrđene formule za sve prioritetne fakultete', () => {
    const nazivi = POTVRDENI_STUDIJI.map(studijKey);
    for (const k of ['Medicina_Zagreb', 'Dentalna medicina_Zagreb', 'Farmacija_Zagreb', 'Kineziologija_Zagreb', 'Arhitektura i urbanizam_Zagreb', 'Elektrotehnika i IT i Računarstvo_Zagreb', 'Pravo_Zagreb', 'Ekonomija_Zagreb', 'Psihologija_Zagreb']) expect(nazivi).toContain(k);
  });
});
