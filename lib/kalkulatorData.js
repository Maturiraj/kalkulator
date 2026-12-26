// Prijelazni oblik za module koji još čitaju pragove uz popis (prijemni, admin-pragovi).
// Novi kod uvozi app/kalkulator/studiji.js, a prag traži od poslužitelja.
import { STUDIJI, POTVRDENI_STUDIJI as POTVRDENI, studijKey } from '../app/kalkulator/studiji.js';
import { PRAGOVI_2025 } from '../app/kalkulator/pragovi2025.js';

export * from '../app/kalkulator/studiji.js';

const sPragom = (s) => ({ ...s, prag: PRAGOVI_2025[studijKey(s)] });
export const STUDIJI_2025 = STUDIJI.map(sPragom);
export const POTVRDENI_STUDIJI = POTVRDENI.map(sPragom);
