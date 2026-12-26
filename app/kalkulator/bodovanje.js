// Jedini izvor formula i pravila izračuna. Pragovi su u pragovi2025.js.
//
// Pravila (opći dio natječaja Sveučilišta u Zagrebu, isto vrijedi i za FESB):
//   bodovi = postignuti rezultat / najveći mogući rezultat × najveći broj bodova
//   - uspjeh u srednjoj školi: prosjek / 5
//   - predmet za koji je propisana viša razina: postotak / 100, osnovna razina nije dovoljna
//   - predmet bez propisane razine: viša razina vrijedi 1,6 puta više od osnovne,
//     pa je najveći mogući rezultat 160
// Hrvatski jezik od 2023. ima jedinstvenu razinu i računa se kao postotak / 100.
//
// Studij kojeg ovdje nema nema potvrđenu formulu. Za njega se bodovi i šansa NE računaju.

export const IZVORI = {
  azvo2025: {
    naziv: 'AZVO, Bodovni pragovi (22. 9. 2025.), objavljeno na srednja.hr',
    url: 'https://www.srednja.hr/app/uploads/2025/09/bodovni-prag-za-upis-fakulteta-2025.pdf',
    provjereno: '2026-12-26',
  },
  unizg2025: {
    naziv: 'Sveučilište u Zagrebu, natječaj za upis 2025./2026.',
    url: 'https://www.unizg.hr/fileadmin/rektorat/Studiji_studiranje/Upisi/Natjecaji_kvote/upisi/2025_2026/Natjec__aj_prijediplomski__integrirani_i_strucni_prijediplomski_studiji_2025.-2026..pdf',
    provjereno: '2026-12-26',
  },
  unizg2026: {
    naziv: 'Sveučilište u Zagrebu, natječaj za upis 2026./2027.',
    url: 'https://www.unizg.hr/fileadmin/rektorat/Studiji_studiranje/Upisi/Natjecaji_kvote/upisi/2026_2027/Natjec__aj_prijediplomski__integrirani_i_strucni_prijediplomski_studiji_2026_2027_Final.pdf',
    provjereno: '2026-12-26',
  },
  unist2025: {
    naziv: 'Sveučilište u Splitu, natječaj za upis 2025./2026.',
    url: 'http://www.rektorski-zbor.hr/fileadmin/rektorat/O_Sveucilistu/Tijela_sluzbe/Rektorski_zbor/NATJECAJ_2025_26/UNIST_Natjecaj_za_upis_na_prijediplomski_i_integrirani_studij_2025_26.pdf',
    provjereno: '2026-12-26',
  },
};

export const IZBORNI_PREDMETI = {
  biologija: 'Biologija', etika: 'Etika', filozofija: 'Filozofija', fizika: 'Fizika',
  geografija: 'Geografija', glazbena: 'Glazbena umjetnost', informatika: 'Informatika',
  kemija: 'Kemija', likovna: 'Likovna umjetnost', logika: 'Logika', pig: 'Politika i gospodarstvo',
  povijest: 'Povijest', psihologija: 'Psihologija', sociologija: 'Sociologija', vjeronauk: 'Vjeronauk',
};

// prag i min su bodovi ispod kojih pristupnik ne može na rang-listu.
export const PROVJERE = {
  mef: { naziv: 'Prijemni ispit MEF-a', kratko: 'MEF Zagreb', max: 600, prag: 305, dijelovi: [
    { naziv: 'Biologija', max: 200, min: 80 }, { naziv: 'Kemija', max: 200, min: 80 }, { naziv: 'Fizika', max: 200, min: 80 } ] },
  af: { naziv: 'Dodatna provjera AF-a', kratko: 'Arhitektura Zagreb', max: 600, prag: 250, dijelovi: [
    { naziv: 'Likovne i grafičke sposobnosti', max: 200 }, { naziv: 'Percepcija prostora', max: 200 }, { naziv: 'Opća kultura', max: 200 } ] },
  dizajn: { naziv: 'Provjera i intervju za Dizajn', kratko: 'Dizajn Zagreb', max: 650, prag: 260 },
  kif: { naziv: 'Provjera motoričkih znanja KIF-a', kratko: 'Kineziologija Zagreb', max: 450, prag: 162, dijelovi: [
    'Atletika', 'Borilački sportovi', 'Košarka', 'Nogomet', 'Odbojka', 'Ples', 'Ritmička gimnastika', 'Rukomet', 'Sportska gimnastika',
  ].map((naziv) => ({ naziv, max: 50 })) },
  trener: { naziv: 'Motorička provjera za Izobrazbu trenera', kratko: 'Izobrazba trenera Zagreb', max: 450, prag: 162 },
  sfzg: { naziv: 'Test psihomotorike SFZG-a', kratko: 'Dentalna medicina Zagreb', max: 100, prag: 15 },
  hspsih: { naziv: 'Psihologijsko testiranje', kratko: 'Psihologija, Hrvatski studiji', max: 150, prag: 22.5 },
};

const A = 'A';
const uvjet = (max, ...predmeti) => ({ max, predmeti, uvjet: true });
const dodatno = (max, ...predmeti) => ({ max, predmeti, uvjet: false });
// Predmet: [najveći broj bodova, propisana razina ili undefined]
const zg = (f) => ({ izvori: ['unizg2025', 'unizg2026'], izborni: [], ...f });
const split = (f) => ({ izvori: ['unist2025'], ocjene: 400, hr: [0], strani: [0], ...f });

const FARMACIJA = zg({ ocjene: 250, hr: [50], mat: [200, A], strani: [50, A], izborni: [uvjet(200, 'kemija'), dodatno(200, 'biologija')], postignuca: 50 });
const EFZG = zg({ ocjene: 400, hr: [100], mat: [100], strani: [100], izborni: [dodatno(200, 'pig')], postignuca: 100 });
const FER = zg({ ocjene: 320, ocjeneMature: 80, hr: [0], mat: [360, A], strani: [0], izborni: [uvjet(240, 'fizika')] });
const PRAVNI_STRUCNI = zg({ ocjene: 450, hr: [250], mat: [100], strani: [200, A] });
const TRENER = zg({ ocjene: 200, hr: [90], mat: [80], strani: [80], provjera: 'trener', postignuca: 100 });
const FESB_IT = [dodatno(180, 'fizika'), dodatno(60, 'informatika')];

export const FORMULE = {
  'Medicina_Zagreb': zg({ ocjene: 160, hr: [80], mat: [80, A], strani: [80, A], provjera: 'mef', napomena: 'Kao strani jezik vrednuje se engleski.' }),
  'Dentalna medicina_Zagreb': zg({ ocjene: 220, hr: [100], mat: [40, A], strani: [90, A], izborni: [uvjet(150, 'biologija'), uvjet(150, 'fizika'), uvjet(150, 'kemija')], provjera: 'sfzg', napomena: 'Kao strani jezik vrednuje se engleski.' }),
  'Farmacija_Zagreb': FARMACIJA,
  'Medicinska biokemija_Zagreb': FARMACIJA,
  'Veterinarska medicina_Zagreb': zg({ ocjene: 370, hr: [150], mat: [50, A], strani: [100, A], izborni: [uvjet(300, 'biologija', 'fizika', 'kemija')], postignuca: 30 }),
  'Arhitektura i urbanizam_Zagreb': zg({ ocjene: 150, hr: [25], mat: [200], strani: [0, A], izborni: [dodatno(25, 'likovna')], provjera: 'af' }),
  'Dizajn_Zagreb': zg({ ocjene: 100, hr: [50], mat: [50], strani: [50, A], izborni: [uvjet(100, 'likovna')], provjera: 'dizajn' }),
  'Elektrotehnika i IT i Računarstvo_Zagreb': FER,
  'Elektrotehnika i IT (engleski)_Zagreb': FER,
  'Ekonomija_Zagreb': EFZG,
  'Poslovna ekonomija_Zagreb': EFZG,
  'Bachelor in Economics_Zagreb': EFZG,
  'Bachelor in Business_Zagreb': EFZG,
  'Pravo_Zagreb': zg({ ocjene: 300, hr: [200], mat: [150], strani: [200, A], izborni: [uvjet(100, 'povijest', 'filozofija', 'logika', 'sociologija', 'pig')], postignuca: 50 }),
  'Socijalni rad_Zagreb': zg({ ocjene: 300, hr: [200], mat: [150], strani: [200, A], izborni: [uvjet(100, 'psihologija', 'filozofija', 'logika', 'sociologija', 'pig')], postignuca: 50 }),
  'Javna uprava_Zagreb': PRAVNI_STRUCNI,
  'Porezni studij_Zagreb': PRAVNI_STRUCNI,
  'Psihologija_Zagreb': zg({ ocjene: 200, hr: [300], mat: [300, A], strani: [120, A], izborni: [uvjet(50, 'psihologija', 'biologija', 'filozofija', 'fizika', 'informatika', 'kemija', 'logika', 'sociologija')], postignuca: 80 }),
  'Psihologija (Hrv. studiji)_Zagreb': zg({ ocjene: 200, hr: [250], mat: [150], strani: [150, A], izborni: [uvjet(50, 'psihologija', 'biologija', 'logika')], provjera: 'hspsih', postignuca: 50 }),
  'Kineziologija_Zagreb': zg({ ocjene: 200, hr: [90], mat: [80], strani: [80], provjera: 'kif', postignuca: 100 }),
  'Izobrazba trenera (Kondicijska priprema)_Zagreb': TRENER,
  'Izobrazba trenera (Fitnes)_Zagreb': TRENER,
  'Elektrotehnika i IT_Split': split({ mat: [360, A], izborni: FESB_IT }),
  'Računarstvo_Split': split({ mat: [360, A], izborni: FESB_IT }),
  'Strojarstvo_Split': split({ mat: [360, A], izborni: [dodatno(240, 'fizika')] }),
  'Brodogradnja_Split': split({ mat: [360], izborni: [dodatno(240, 'fizika')] }),
  'Industrijsko inženjerstvo_Split': split({ mat: [360], izborni: FESB_IT }),
};

export const PRAZNI_REZULTATI = {
  prosjek: 4.0, hr: 60, mat: 50, matRazina: '', strani: 65, straniRazina: '', ocjeneMature: 0,
  izb1: 0, izb1Predmet: '', izb2: 0, izb2Predmet: '', izb3: 0, izb3Predmet: '', provjere: {},
};

const broj = (v, min, max, zadano) => (Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : zadano);
const razina = (v) => (v === 'A' || v === 'B' ? v : '');

/** Stari spremljeni rezultati, dijeljena poveznica i ručni unos svode se na isti oblik. */
export function normalizirajRezultate(ulaz) {
  const r = ulaz && typeof ulaz === 'object' ? { ...PRAZNI_REZULTATI, ...ulaz } : PRAZNI_REZULTATI;
  const izlaz = {
    prosjek: broj(r.prosjek, 2, 5, 4), hr: broj(r.hr, 0, 100, 0),
    mat: broj(r.mat, 0, 100, 0), matRazina: razina(r.matRazina),
    strani: broj(r.strani, 0, 100, 0), straniRazina: razina(r.straniRazina),
    ocjeneMature: broj(r.ocjeneMature, 0, 5, 0), provjere: {},
  };
  for (const n of [1, 2, 3]) {
    izlaz[`izb${n}`] = broj(r[`izb${n}`], 0, 100, 0);
    izlaz[`izb${n}Predmet`] = Object.hasOwn(IZBORNI_PREDMETI, r[`izb${n}Predmet`]) ? r[`izb${n}Predmet`] : '';
  }
  for (const id of Object.keys(PROVJERE)) {
    const v = r.provjere?.[id];
    if (v !== undefined && v !== null && v !== '' && Number.isFinite(Number(v))) izlaz.provjere[id] = broj(v, 0, 100, 0);
  }
  return izlaz;
}

/** Na jednu decimalu, uvijek naniže: 654,26 nije dosegnulo prag 654,3. Dodatak poništava ostatke računanja. */
export const naDesetinku = (n) => Math.floor(n * 10 + 1e-6) / 10;

/** Najveći mogući zbroj bez dodatnih postignuća, najviše 1000. */
export function najviseBodova(kljuc) {
  const f = Object.hasOwn(FORMULE, kljuc) ? FORMULE[kljuc] : null;
  if (!f) return null;
  return Math.min(1000, f.ocjene + (f.ocjeneMature ?? 0) + f.hr[0] + f.mat[0] + f.strani[0]
    + f.izborni.reduce((z, i) => z + i.max, 0) + (f.provjera ? PROVJERE[f.provjera].max : 0));
}

/**
 * status: 'nepotvrdeno' nema potvrđene formule, bodovi su null
 *         'nedostaje'   nije unesen uvjet za upis, bodovi su djelomičan zbroj
 *         'uvjet'       uneseno, ali ne zadovoljava propisani uvjet
 *         'ok'          bodovi se smiju usporediti s pragom
 */
export function izracunaj(rezultati, kljuc) {
  const f = Object.hasOwn(FORMULE, kljuc) ? FORMULE[kljuc] : null;
  if (!f) return { status: 'nepotvrdeno', bodovi: null, najvise: null, dijelovi: [], nedostaje: [], uvjeti: [] };
  const r = normalizirajRezultate(rezultati);
  const dijelovi = [], nedostaje = [], uvjeti = [];
  const dodaj = (naziv, bodovi, max) => { if (max > 0) dijelovi.push({ naziv, bodovi, max }); };

  dodaj('Uspjeh u srednjoj školi', (r.prosjek / 5) * f.ocjene, f.ocjene);
  if (f.ocjeneMature) {
    if (r.ocjeneMature < 1) nedostaje.push('prosjek ocjena iz obveznih ispita mature');
    dodaj('Ocjene obveznih ispita', r.ocjeneMature < 1 ? 0 : (r.ocjeneMature / 5) * f.ocjeneMature, f.ocjeneMature);
  }
  if (r.hr <= 0) nedostaje.push('Hrvatski jezik');
  dodaj('Hrvatski jezik', (r.hr / 100) * f.hr[0], f.hr[0]);

  for (const [polje, naziv] of [['mat', 'Matematika'], ['strani', 'Strani jezik']]) {
    const [max, propisana] = f[polje];
    const postotak = r[polje], rz = r[`${polje}Razina`];
    let bodovi = 0;
    if (postotak <= 0) nedostaje.push(naziv);
    else if (!rz && (max > 0 || propisana)) nedostaje.push(`razina: ${naziv}`);
    else if (propisana === A && rz !== A) uvjeti.push(`${naziv}: potrebna je viša razina`);
    else bodovi = (postotak / (propisana === A || rz === A ? 100 : 160)) * max;
    dodaj(naziv, bodovi, max);
  }

  const polozeni = {};
  for (const n of [1, 2, 3]) {
    const p = r[`izb${n}Predmet`];
    if (p && r[`izb${n}`] > 0) polozeni[p] = Math.max(polozeni[p] ?? 0, r[`izb${n}`]);
  }
  for (const i of f.izborni) {
    const naziv = i.predmeti.map((p) => IZBORNI_PREDMETI[p]).join(' ili ');
    const najbolji = Math.max(0, ...i.predmeti.map((p) => polozeni[p] ?? 0));
    if (i.uvjet && !najbolji) nedostaje.push(naziv);
    dodaj(i.predmeti.length > 2 ? 'Izborni predmet' : naziv, (najbolji / 100) * i.max, i.max);
  }

  if (f.provjera) {
    const p = PROVJERE[f.provjera], postotak = r.provjere[f.provjera];
    if (postotak === undefined) nedostaje.push(p.naziv);
    const bodovi = ((postotak ?? 0) / 100) * p.max;
    if (postotak !== undefined && bodovi < p.prag) uvjeti.push(`${p.naziv}: najmanje ${String(p.prag).replace('.', ',')} od ${p.max} bodova`);
    dodaj(p.naziv, bodovi, p.max);
  }

  const bodovi = naDesetinku(Math.min(1000, dijelovi.reduce((z, d) => z + d.bodovi, 0)));
  const status = uvjeti.length ? 'uvjet' : nedostaje.length ? 'nedostaje' : 'ok';
  return { status, bodovi, najvise: najviseBodova(kljuc), dijelovi, nedostaje, uvjeti };
}
