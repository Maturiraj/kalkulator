'use client';

import React from 'react';
import {
  FORMULE, IZBORNI_PREDMETI, IZVORI, PROVJERE, POTVRDENI_STUDIJI, GODINA_PRAGA, STUDIJI,
  chanceLabel, naDesetinku, ocijeniStudij, studijKey,
} from './studiji';

export const bod = (n) => (Number.isFinite(n) ? String(n).replace('.', ',') : '—');
export const razlika = (n) => (Number.isFinite(n) ? `${n > 0 ? '+' : ''}${bod(n)}` : '—');

const BOJA = { high: 'var(--green)', mid: 'var(--gold)', low: 'var(--red)' };
export const bojaSanse = (c) => BOJA[c] ?? 'var(--muted)';

/** Zašto nema šanse, u jednoj rečenici. */
export function razlogBezSanse({ status, nedostaje, uvjeti }) {
  if (status === 'nepotvrdeno') return 'Formula bodovanja nije potvrđena u službenom izvoru, pa šansu ne računamo.';
  if (status === 'uvjet') return `Ne ispunjavaš uvjet. ${uvjeti.join('; ')}.`;
  if (status === 'nedostaje') return `Za šansu još unesi: ${nedostaje.join(', ')}.`;
  return null;
}

function Izvori({ kljuc }) {
  const popis = ['azvo2025', ...(FORMULE[kljuc]?.izvori ?? [])].map((i) => IZVORI[i]);
  return (
    <div className="izvori">
      Izvori: {popis.map((i, n) => (
        <React.Fragment key={i.url}>{n > 0 && ' · '}<a href={i.url} target="_blank" rel="noreferrer">{i.naziv}</a></React.Fragment>
      ))}. Provjereno {popis[0].provjereno.split('-').reverse().map(Number).join('. ')}.
    </div>
  );
}

function Napomene({ kljuc }) {
  const f = FORMULE[kljuc];
  if (!f) return null;
  return (
    <>
      {f.napomena && <p className="izr-napomena">{f.napomena}</p>}
      {f.postignuca && <p className="izr-napomena">Dodatna postignuća donose još do {f.postignuca} bodova. Nisu uračunata jer ovise o kriterijima fakulteta.</p>}
      {f.izvori.includes('unizg2026') && <p className="izr-napomena">Isto bodovanje vrijedilo je i za upis 2026./2027. Uvjeti za 2027./2028. mogu se promijeniti.</p>}
    </>
  );
}

function Dijelovi({ izracun }) {
  if (!izracun.dijelovi.length) return null;
  return (
    <div className="izr-dijelovi">
      {izracun.dijelovi.map((d) => (
        <div key={d.naziv} className="izr-dio">
          <span>{d.naziv}</span>
          <strong>{bod(naDesetinku(d.bodovi))}<small> / {d.max}</small></strong>
          <div className="izr-traka"><div style={{ width: `${(d.bodovi / d.max) * 100}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

/** Besplatni izbor traži potvrdu jer se uz račun poslije ne mijenja. */
function BesplatniIzbor({ studij, onPotvrdi }) {
  const [pita, setPita] = React.useState(false);
  const [salje, setSalje] = React.useState(false);
  if (!pita) {
    return (
      <>
        <button type="button" className="izr-otkljucaj" onClick={() => setPita(true)}>Prikaži prag i razliku besplatno</button>
        <p className="izr-napomena">Vrijedi za jedan studij, onaj koji je sada odabran. Ostali su uz Standard ili Pro.</p>
      </>
    );
  }
  return (
    <div role="group" aria-label="Potvrda besplatnog studija">
      <p className="izr-napomena">Tvoj besplatni studij bit će <strong>{studij.studij} ({studij.grad})</strong>. Izbor se poslije ne može promijeniti.</p>
      <button type="button" className="izr-otkljucaj" disabled={salje} onClick={async () => { setSalje(true); await onPotvrdi(studij.studijKey); setSalje(false); }}>{salje ? 'Učitavam…' : 'Potvrdi studij'}</button>
      <button type="button" className="izr-otkljucaj" disabled={salje} onClick={() => setPita(false)}>Odustani</button>
    </div>
  );
}

/** Odabrani studij: bodovi po službenoj formuli i koliko nedostaje do praga. */
export function CiljaniStudij({ cilj, setCilj, studij, pristup, imaPlan, prijavljen, onPlan }) {
  const i = studij?.izracun;
  const razlog = i && razlogBezSanse(i);
  const vidiPrag = Number.isFinite(studij?.prag);
  const besplatni = POTVRDENI_STUDIJI.find((s) => studijKey(s) === pristup.odabrani);
  return (
    <div className="total-box">
      <label className="total-label" htmlFor="ciljani-studij">Bodovi za studij</label>
      <select id="ciljani-studij" className="izr-select" value={cilj ?? ''} onChange={(e) => setCilj(e.target.value || null)}>
        <option value="">Odaberi studij</option>
        {POTVRDENI_STUDIJI.map((s) => <option key={studijKey(s)} value={studijKey(s)}>{s.studij}, {s.fakultet} ({s.grad})</option>)}
      </select>
      {!studij ? (
        <p className="izr-napomena">Svaki fakultet boduje drukčije, pa zajednički zbroj ne postoji. Potvrđene formule imamo za {POTVRDENI_STUDIJI.length} od {STUDIJI.length} studija.</p>
      ) : (
        <>
          <div className="total-value" data-testid="cilj-bodovi">{bod(studij.mojiBodovi)}</div>
          <div className="total-max">{i.status === 'nedostaje' ? 'zasad, ' : ''}od najviše {i.najvise} bodova</div>
          {razlog && <p className={`izr-upozorenje ${i.status}`}>{razlog}</p>}
          {vidiPrag ? (
            <p className="izr-prag">
              Prag {GODINA_PRAGA}.: <strong>{bod(studij.prag)}</strong>
              {studij.diff !== null && <> · <strong style={{ color: bojaSanse(studij.chance) }}>{studij.diff >= 0 ? `${bod(studij.diff)} iznad praga` : `nedostaje ti ${bod(-studij.diff)}`}</strong></>}
            </p>
          ) : pristup.ucitava ? (
            <p className="izr-napomena" role="status">Učitavam prag…</p>
          ) : !prijavljen ? (
            <>
              <a className="izr-otkljucaj" href={`/prijava?nacin=registracija&redirect=${encodeURIComponent(`/kalkulator?studij=${encodeURIComponent(studij.studijKey)}`)}`}>Prijavi se ili registriraj za prag</a>
              <p className="izr-napomena">Uz besplatan račun vidiš prag i razliku za jedan studij. Vraćamo te na {studij.studij} ({studij.grad}).</p>
            </>
          ) : imaPlan || (pristup.greska && !besplatni) ? (
            <>
              <p className="izr-upozorenje uvjet" role="alert">{pristup.greska ?? 'Prag trenutačno nije dostupan.'}</p>
              <button type="button" className="izr-otkljucaj" onClick={pristup.ponovi}>Pokušaj ponovno</button>
            </>
          ) : besplatni ? (
            <>
              <button type="button" className="izr-otkljucaj" onClick={onPlan}>🔒 Prag i razlika uz Standard ili Pro</button>
              <p className="izr-napomena">Besplatni prikaz iskorišten je za studij {besplatni.studij} ({besplatni.grad}).</p>
            </>
          ) : (
            <BesplatniIzbor key={studij.studijKey} studij={studij} onPotvrdi={pristup.potvrdi} />
          )}
          <Dijelovi izracun={i} />
          <Napomene kljuc={studij.studijKey} />
          <Izvori kljuc={studij.studijKey} />
        </>
      )}
    </div>
  );
}

function Razina({ value, onChange, naziv }) {
  return (
    <span className={`izr-razina${value ? '' : ' prazno'}`} role="group" aria-label={`Razina: ${naziv}`}>
      {['A', 'B'].map((x) => (
        <button key={x} type="button" aria-pressed={value === x} onClick={() => onChange(x)}>{x === 'A' ? 'A viša' : 'B osnovna'}</button>
      ))}
    </span>
  );
}

function Postotak({ id, value, onChange, naziv, glas }) {
  const postavi = (v) => onChange(Math.min(100, Math.max(0, Number.parseInt(v, 10) || 0)));
  return (
    <div className="score-input-wrap">
      <input type="range" min="0" max="100" step="1" className="score-slider" value={value} aria-label={`${naziv}, klizač`} onChange={(e) => postavi(e.target.value)} />
      <input id={id} type="number" min="0" max="100" className="score-input" value={value} aria-label={`${naziv}, postotak`} onChange={(e) => postavi(e.target.value)} />
      <span className="score-max">%</span>
      {glas}
    </div>
  );
}

/** Predmeti mature s razinom, izborni s nazivom i dodatne provjere po fakultetu. */
export function UnosMature({ scores, setScore, glasovniGumb }) {
  const [provjera, setProvjera] = React.useState('mef');
  const vrijednost = scores.provjere[provjera];
  const postaviProvjeru = (v) => {
    const provjere = { ...scores.provjere };
    if (v === '') delete provjere[provjera];
    else provjere[provjera] = Math.min(100, Math.max(0, Number(v) || 0));
    setScore('provjere', provjere);
  };
  return (
    <>
      <div className="score-section">
        <div className="score-section-label">Državna matura, % riješenosti</div>
        <div className="score-row">
          <div className="score-label">Hrvatski jezik<small>Jedinstvena razina</small></div>
          <Postotak value={scores.hr} naziv="Hrvatski jezik" onChange={(v) => setScore('hr', v)} glas={glasovniGumb('hr')} />
        </div>
        {[['mat', 'Matematika'], ['strani', 'Strani jezik']].map(([k, naziv]) => (
          <div key={k} className="score-row">
            <div className="score-label">{naziv}
              <Razina naziv={naziv} value={scores[`${k}Razina`]} onChange={(v) => setScore(`${k}Razina`, v)} />
            </div>
            <Postotak value={scores[k]} naziv={naziv} onChange={(v) => setScore(k, v)} glas={glasovniGumb(k)} />
          </div>
        ))}
        {[1, 2, 3].map((n) => (
          <div key={n} className="score-row">
            <div className="score-label">
              <select className="izr-predmet" aria-label={`Izborni predmet ${n}`} value={scores[`izb${n}Predmet`]} onChange={(e) => setScore(`izb${n}Predmet`, e.target.value)}>
                <option value="">Izborni predmet {n}</option>
                {Object.entries(IZBORNI_PREDMETI).map(([k, naziv]) => <option key={k} value={k}>{naziv}</option>)}
              </select>
              {scores[`izb${n}`] > 0 && !scores[`izb${n}Predmet`] && <small className="izr-fali">Odaberi predmet da se bodovi računaju</small>}
            </div>
            <Postotak value={scores[`izb${n}`]} naziv={`Izborni predmet ${n}`} onChange={(v) => setScore(`izb${n}`, v)} />
          </div>
        ))}
        <div className="score-row">
          <div className="score-label">Prosjek ocjena iz obveznih ispita<small>Samo za FER, 0 = ne znam</small></div>
          <div className="score-input-wrap">
            <input type="number" min="0" max="5" step="0.01" className="score-input" value={scores.ocjeneMature} aria-label="Prosjek ocjena iz obveznih ispita mature"
              onChange={(e) => setScore('ocjeneMature', Math.min(5, Math.max(0, Number.parseFloat(e.target.value) || 0)))} />
          </div>
        </div>
      </div>

      <div className="score-section">
        <div className="score-section-label">Prijemni i dodatne provjere</div>
        <div className="score-row">
          <div className="score-label">
            <select className="izr-predmet" aria-label="Dodatna provjera" value={provjera} onChange={(e) => setProvjera(e.target.value)}>
              {Object.entries(PROVJERE).map(([k, p]) => <option key={k} value={k}>{p.kratko}</option>)}
            </select>
            <small>{PROVJERE[provjera].naziv}, najviše {PROVJERE[provjera].max} bodova</small>
          </div>
          <div className="score-input-wrap">
            <input type="number" min="0" max="100" className="score-input" value={vrijednost ?? ''} placeholder="—" aria-label="Rezultat provjere, postotak" onChange={(e) => postaviProvjeru(e.target.value)} />
            <span className="score-max">%</span>
          </div>
        </div>
      </div>
    </>
  );
}

export function StudijModal({ studij, onClose }) {
  if (!studij) return null;
  const { izracun: i, prag, mojiBodovi, chance, diff } = studij;
  const boja = bojaSanse(chance);
  const usporedivo = diff !== null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-label={studij.studij}>
        <div className="modal-header">
          <div className="modal-title">{studij.studij}</div>
          <button className="modal-close" onClick={onClose} aria-label="Zatvori">×</button>
        </div>
        <div className="modal-fak">{studij.fakultet} · {studij.grad}</div>
        <div className="termometar-stats" style={{ marginTop: 0, marginBottom: 16 }}>
          <div className="termometar-stat"><div className="termometar-stat-val" style={{ color: 'var(--blue)' }}>{bod(mojiBodovi)}</div><div className="termometar-stat-lbl">{i.status === 'nedostaje' ? 'Zasad' : 'Moji bodovi'}</div></div>
          <div className="termometar-stat"><div className="termometar-stat-val">{bod(prag)}</div><div className="termometar-stat-lbl">Prag {GODINA_PRAGA}.</div></div>
          <div className="termometar-stat"><div className="termometar-stat-val" style={{ color: boja }}>{razlika(diff)}</div><div className="termometar-stat-lbl">Razlika</div></div>
        </div>
        {usporedivo && <div className="termometar-bar"><div className="termometar-fill" style={{ width: `${Math.min(100, (mojiBodovi / prag) * 100)}%`, background: boja }} /></div>}
        <span className={`chance-badge ${chance}`}>{chanceLabel(chance, i.status)}</span>
        {!usporedivo && razlogBezSanse(i) && <p className={`izr-upozorenje ${i.status}`}>{razlogBezSanse(i)}</p>}
        <Dijelovi izracun={i} />
        <Napomene kljuc={studij.studijKey} />
        <p className="izr-napomena">Nemamo potvrđene pragove prijašnjih godina, pa trend ne prikazujemo.</p>
        <Izvori kljuc={studij.studijKey} />
      </div>
    </div>
  );
}

const MODAL_FAKULTETI = [
  { provjera: 'mef', kljuc: 'Medicina_Zagreb', naziv: '🏥 Medicina' },
  { provjera: 'af', kljuc: 'Arhitektura i urbanizam_Zagreb', naziv: '🏛️ Arhitektura' },
  { provjera: 'kif', kljuc: 'Kineziologija_Zagreb', naziv: '🏃 Kineziologija' },
];

/** Unos prijemnog po dijelovima. Matura se uzima iz glavnog obrasca, formula je ista kao drugdje. */
export function PrijemniKalkulator({ onClose, scores, setScore, pragovi }) {
  const [aktivni, setAktivni] = React.useState(0);
  const [dijelovi, setDijelovi] = React.useState({});
  const { provjera, kljuc } = MODAL_FAKULTETI[aktivni];
  const p = PROVJERE[provjera];
  const uneseno = dijelovi[provjera] ?? {};
  const zbroj = p.dijelovi.reduce((z, d) => z + (uneseno[d.naziv] ?? 0), 0);
  const ispodMinimuma = p.dijelovi.filter((d) => d.min && uneseno[d.naziv] !== undefined && uneseno[d.naziv] < d.min);
  const nepotpuno = p.dijelovi.some((d) => uneseno[d.naziv] === undefined);
  const provjere = { ...scores.provjere };
  if (nepotpuno) delete provjere[provjera];
  else provjere[provjera] = (zbroj / p.max) * 100;
  const studij = ocijeniStudij({ ...POTVRDENI_STUDIJI.find((s) => studijKey(s) === kljuc), prag: pragovi[kljuc] }, { ...scores, provjere });
  const smije = studij.diff !== null && !ispodMinimuma.length;
  const razlog = ispodMinimuma.length
    ? `Ispod minimuma od 40 %: ${ispodMinimuma.map((d) => d.naziv).join(', ')}.`
    : razlogBezSanse(studij.izracun);
  const promijeni = (d, v) => setDijelovi((s) => {
    const novo = { ...s[provjera] };
    if (v === '') delete novo[d.naziv];
    else novo[d.naziv] = Math.min(d.max, Math.max(0, Number(v) || 0));
    return { ...s, [provjera]: novo };
  });
  return (
    <div className="pr-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pr-modal" role="dialog" aria-modal="true" aria-label="Prijemni kalkulator">
        <div className="pr-header" style={{ paddingBottom: 12 }}>
          <div><div className="pr-title">🎓 Prijemni kalkulator</div><div className="pr-subtitle">Upiši bodove po dijelovima. Rezultati mature uzimaju se iz glavnog obrasca.</div></div>
          <button className="pr-close" onClick={onClose} aria-label="Zatvori">×</button>
        </div>
        <div className="pr-tabs">
          {MODAL_FAKULTETI.map((f, n) => <button key={f.kljuc} className={`pr-tab${n === aktivni ? ' active' : ''}`} onClick={() => setAktivni(n)}>{f.naziv}</button>)}
        </div>
        <div className="pr-body">
          <div className="pr-section-title">{p.naziv}<span style={{ float: 'right', color: 'var(--txt)' }}>{bod(zbroj)}/{p.max}</span></div>
          {p.dijelovi.map((d) => (
            <div key={d.naziv} className="pr-row">
              <label className="pr-row-label" htmlFor={`pr-${provjera}-${d.naziv}`}>{d.naziv}{d.min && <small>najmanje {d.min} bodova</small>}</label>
              <input id={`pr-${provjera}-${d.naziv}`} type="number" min="0" max={d.max} className="pr-input" placeholder="—" value={uneseno[d.naziv] ?? ''} onChange={(e) => promijeni(d, e.target.value)} />
              <span className="pr-max">/ {d.max}</span>
            </div>
          ))}
          <p className="izr-napomena">Razredbeni prag provjere: {p.prag} od {p.max} bodova.{provjera === 'kif' && ' Provjera plivanja je eliminacijska.'}</p>
          <div className="pr-result">
            <div className="pr-total">{bod(studij.mojiBodovi)}</div>
            <div className="pr-total-lbl">{studij.izracun.status === 'nedostaje' ? 'zasad, ' : ''}od najviše {studij.izracun.najvise} bodova</div>
            <div className="pr-prag-box">
              <strong>Prag {GODINA_PRAGA}.: {bod(studij.prag)}</strong>
              {smije && <><br />{studij.diff >= 0 ? `${bod(studij.diff)} iznad praga` : `Nedostaje ti ${bod(-studij.diff)}`}</>}
            </div>
            {razlog && <p className={`izr-upozorenje ${ispodMinimuma.length ? 'uvjet' : studij.izracun.status}`}>{razlog}</p>}
            {smije && <div className="pr-chance" style={{ color: bojaSanse(studij.chance), border: '1px solid currentColor' }}>{chanceLabel(studij.chance)}</div>}
          </div>
          <Dijelovi izracun={studij.izracun} />
          <Napomene kljuc={kljuc} />
          <Izvori kljuc={kljuc} />
          <button type="button" className="izr-otkljucaj" disabled={nepotpuno || ispodMinimuma.length > 0} onClick={() => { setScore('provjere', provjere); onClose(); }}>Upiši rezultat u glavni obrazac</button>
        </div>
      </div>
    </div>
  );
}

export const IZRACUN_CSS = `
.izr-select,.izr-predmet{width:100%;background:var(--s2);color:var(--txt);border:1px solid var(--border);border-radius:8px;padding:8px;font:600 13px 'DM Sans',sans-serif}
.izr-select{margin:8px 0 12px;min-height:44px}
.izr-predmet{max-width:170px;padding:7px}
.izr-razina{display:flex;gap:4px;margin-top:5px}
.izr-razina button{padding:5px 8px;border-radius:7px;border:1px solid var(--border);background:transparent;color:var(--muted);font:600 11px 'DM Sans',sans-serif;cursor:pointer}
.izr-razina.prazno button{border-color:var(--gold)}
.izr-razina button[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}
.izr-fali{color:var(--gold)!important}
.izr-napomena,.izvori{font-size:11px;color:var(--muted);line-height:1.5;margin-top:10px;text-align:left}
.izvori a{color:var(--blue);overflow-wrap:anywhere}
.izr-prag{font-size:14px;color:var(--txt);margin-top:10px}
.izr-upozorenje{font-size:12px;line-height:1.5;margin-top:10px;padding:9px 12px;border-radius:9px;text-align:left;color:var(--txt);background:rgba(233,180,70,.1);border:1px solid rgba(233,180,70,.3)}
.izr-upozorenje.uvjet{background:rgba(240,92,92,.1);border-color:rgba(240,92,92,.3)}
.izr-upozorenje.nepotvrdeno{background:rgba(123,130,160,.1);border-color:var(--border)}
.izr-otkljucaj{display:inline-block;text-decoration:none;margin-top:12px;padding:10px 14px;min-height:44px;border-radius:10px;border:1px solid rgba(75,123,255,.35);background:rgba(75,123,255,.1);color:var(--blue);font:600 12px 'DM Sans',sans-serif;cursor:pointer}
.izr-otkljucaj:disabled{opacity:.5;cursor:default}
.izr-dijelovi{margin-top:14px;text-align:left}
.izr-dio{display:grid;grid-template-columns:1fr auto;gap:3px 10px;font-size:12px;color:var(--txt);padding:5px 0}
.izr-dio small{color:var(--muted);font-weight:400}
.izr-traka{grid-column:1/-1;height:5px;border-radius:3px;background:var(--border);overflow:hidden}
.izr-traka div{height:100%;background:var(--blue)}
.chance-badge.unknown{background:rgba(123,130,160,.1);color:var(--muted)}
.result-item.chance-unknown{border-left:3px solid var(--border)}
@media(max-width:480px){
.kcard .score-slider{display:none}
.result-item{grid-template-columns:minmax(0,1fr) auto auto}
.result-item>.chance-badge{grid-column:1;grid-row:2;justify-self:start}
}
`;
