Pokreni u ovoj mapi (treba `pdftotext` iz paketa poppler-utils; izlazne datoteke ne spremaj u git):

1. `mkdir -p web && curl -fL -o web/prag2025.pdf https://www.srednja.hr/app/uploads/2025/09/bodovni-prag-za-upis-fakulteta-2025.pdf && pdftotext -layout web/prag2025.pdf web/p25.txt`
2. `git show c5f224e:lib/kalkulatorData.js > old.mjs` (popis studija prije ispravka pragova)
3. `node azvo.mjs && node match.mjs` → `azvo.json` (službeni popis) i `match.json` (upareni studiji); neuparene ispisuje za ručnu provjeru
