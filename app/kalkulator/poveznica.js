import { STUDIJI_2025, normalizirajRezultate, studijKey, trenutniKljuc } from "@/lib/kalkulatorData";

const POZNATI = new Set(STUDIJI_2025.map(studijKey));

const URL_POLJA = { p:"prosjek", hr:"hr", m:"mat", mr:"matRazina", s:"strani", sr:"straniRazina", om:"ocjeneMature",
  i1:"izb1", ip1:"izb1Predmet", i2:"izb2", ip2:"izb2Predmet", i3:"izb3", ip3:"izb3Predmet" };

export function buildShareUrl(fav, sc, profil) {
  const p = new URLSearchParams();
  for (const k of fav) p.append("fav", k);
  for (const [k,polje] of Object.entries(URL_POLJA)) if (sc[polje]!=="") p.set(k,sc[polje]);
  for (const [k,v] of Object.entries(sc.provjere)) p.set(`pr_${k}`,v);
  if (profil?.ime) p.set("ime", profil.ime.slice(0, 20));
  return `${window.location.origin}${window.location.pathname}?${p.toString()}`;
}

export function parseShareUrl() {
  if (typeof window==="undefined") return null;
  const p = new URLSearchParams(window.location.search);
  if (!p.has("p")) return null;
  const sirovo = { izb1:0, izb2:0, izb3:0, provjere:{} };
  for (const [k,polje] of Object.entries(URL_POLJA)) if (p.has(k)) sirovo[polje]=p.get(k);
  for (const [k,v] of p) if (k.startsWith("pr_")) sirovo.provjere[k.slice(3)]=v;
  return {
    scores: normalizirajRezultate(sirovo),
    // Stare poveznice imaju sve favorite u jednom parametru, odvojene zarezom.
    favoriti: p.get("fav") ? new Set(p.getAll("fav").flatMap(v=>POZNATI.has(trenutniKljuc(v))?[v]:v.split(",")).map(trenutniKljuc).filter(k=>POZNATI.has(k))) : null,
  };
}
