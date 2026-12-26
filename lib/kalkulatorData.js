// Popis s pragovima za poslužiteljski kod drugih modula (prijemni, admin-pragovi).
// Uvoz u klijentsku komponentu ruši build jer je pragovi2025.js samo za poslužitelj.
import { STUDIJI, POTVRDENI_STUDIJI as POTVRDENI, studijKey } from '../app/kalkulator/studiji.js';
import { PRAGOVI_2025 } from '../app/kalkulator/pragovi2025.js';

export * from '../app/kalkulator/studiji.js';

const sPragom = (s) => ({ ...s, prag: PRAGOVI_2025[studijKey(s)] });
export const STUDIJI_2025 = STUDIJI.map(sPragom);
export const POTVRDENI_STUDIJI = POTVRDENI.map(sPragom);
