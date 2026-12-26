// Popis studija i pragova za 2025. Formule i pravila izračuna su u app/kalkulator/bodovanje.js.
//
// Prag je stupac "Potrebno bodova" iz AZVO tablice (IZVORI.azvo2025), zaokružen na jednu decimalu.
// Popis sadrži redovite studije; izvanredni su označeni u nazivu. Kvote za Hrvate izvan RH nisu uključene.
// Vrijednosti mijenjaj samo prema službenom izvoru. Pragovi prijašnjih godina nisu potvrđeni i zato ih nema.

import { FORMULE, izracunaj, zaokruzi } from '../app/kalkulator/bodovanje.js';

export * from '../app/kalkulator/bodovanje.js';

export const STUDIJI_2025 = [

  /* ══════════════════════════════════════════════════════════
     ZAGREB — javna sveučilišta
  ══════════════════════════════════════════════════════════ */

  // Agronomski fakultet
  { studij:"Krajobrazna arhitektura",             fakultet:"Agronomski",      grad:"Zagreb",  prag:755.8, polje:"Prirodne znanosti" },
  { studij:"Biljne znanosti",                     fakultet:"Agronomski",      grad:"Zagreb",  prag:454.3, polje:"Prirodne znanosti" },
  { studij:"Agroekologija",                       fakultet:"Agronomski",      grad:"Zagreb",  prag:411.9, polje:"Prirodne znanosti" },
  { studij:"Poljoprivredna tehnika",              fakultet:"Agronomski",      grad:"Zagreb",  prag:377.1, polje:"Prirodne znanosti" },
  { studij:"Agrarna ekonomika",                   fakultet:"Agronomski",      grad:"Zagreb",  prag:376.2, polje:"Ekonomija i pravo" },
  { studij:"Ekološka poljoprivreda",              fakultet:"Agronomski",      grad:"Zagreb",  prag:372.4, polje:"Prirodne znanosti" },
  { studij:"Hortikultura",                        fakultet:"Agronomski",      grad:"Zagreb",  prag:366.9, polje:"Prirodne znanosti" },
  { studij:"Animalne znanosti",                   fakultet:"Agronomski",      grad:"Zagreb",  prag:346.3, polje:"Prirodne znanosti" },
  { studij:"Fitomedicina",                        fakultet:"Agronomski",      grad:"Zagreb",  prag:324.8, polje:"Prirodne znanosti" },

  // Akademija dramske umjetnosti (ADU)
  { studij:"Filmska i TV režija",                 fakultet:"ADU",             grad:"Zagreb",  prag:857.9, polje:"Umjetnost i mediji" },
  { studij:"Baletna pedagogija",                  fakultet:"ADU",             grad:"Zagreb",  prag:735.8, polje:"Umjetnost i mediji" },
  { studij:"Dramaturgija",                        fakultet:"ADU",             grad:"Zagreb",  prag:716.9, polje:"Umjetnost i mediji" },
  { studij:"Gluma",                               fakultet:"ADU",             grad:"Zagreb",  prag:703.6, polje:"Umjetnost i mediji" },
  { studij:"Produkcija",                          fakultet:"ADU",             grad:"Zagreb",  prag:696, polje:"Umjetnost i mediji" },
  { studij:"Montaža",                             fakultet:"ADU",             grad:"Zagreb",  prag:646.2, polje:"Umjetnost i mediji" },
  { studij:"Snimanje",                            fakultet:"ADU",             grad:"Zagreb",  prag:612.8, polje:"Umjetnost i mediji" },
  { studij:"Kazališna režija",                    fakultet:"ADU",             grad:"Zagreb",  prag:533.2, polje:"Umjetnost i mediji" },

  // Akademija likovnih umjetnosti (ALU)
  { studij:"Konzerviranje i restauriranje (Kiparstvo)", fakultet:"ALU",       grad:"Zagreb",  prag:749.3, polje:"Umjetnost i mediji" },
  { studij:"Konzerviranje i restauriranje (Slikarstvo)",fakultet:"ALU",       grad:"Zagreb",  prag:725.9, polje:"Umjetnost i mediji" },
  { studij:"Grafika",                             fakultet:"ALU",             grad:"Zagreb",  prag:667.2, polje:"Umjetnost i mediji" },
  { studij:"Kiparstvo",                           fakultet:"ALU",             grad:"Zagreb",  prag:640.5, polje:"Umjetnost i mediji" },
  { studij:"Animirani film",                      fakultet:"ALU",             grad:"Zagreb",  prag:623.3, polje:"Umjetnost i mediji" },
  { studij:"Likovna kultura",                     fakultet:"ALU",             grad:"Zagreb",  prag:617.8, polje:"Umjetnost i mediji" },
  { studij:"Novi mediji",                         fakultet:"ALU",             grad:"Zagreb",  prag:612.6, polje:"Umjetnost i mediji" },
  { studij:"Slikarstvo",                          fakultet:"ALU",             grad:"Zagreb",  prag:607.5, polje:"Umjetnost i mediji" },

  // Arhitektonski fakultet (AF)
  { studij:"Arhitektura i urbanizam",             fakultet:"AF",              grad:"Zagreb",  prag:642.7, polje:"Graditeljstvo i arhitektura" },
  { studij:"Dizajn",                              fakultet:"AF",              grad:"Zagreb",  prag:684.1, polje:"Graditeljstvo i arhitektura" },

  // Edukacijsko-rehabilitacijski fakultet (ERF)
  { studij:"Logopedija",                          fakultet:"ERF",             grad:"Zagreb",  prag:831.3, polje:"Medicina i zdravstvo" },
  { studij:"Rehabilitacija",                      fakultet:"ERF",             grad:"Zagreb",  prag:779, polje:"Medicina i zdravstvo" },
  { studij:"Socijalna pedagogija",                fakultet:"ERF",             grad:"Zagreb",  prag:761.4, polje:"Medicina i zdravstvo" },

  // Ekonomski fakultet Zagreb (EFZG)
  { studij:"Poslovna ekonomija",                  fakultet:"EFZG",            grad:"Zagreb",  prag:485.7, polje:"Ekonomija i pravo" },
  { studij:"Ekonomija",                           fakultet:"EFZG",            grad:"Zagreb",  prag:465.7, polje:"Ekonomija i pravo" },
  { studij:"Bachelor in Economics",               fakultet:"EFZG",            grad:"Zagreb",  prag:528.6, polje:"Ekonomija i pravo" },
  { studij:"Bachelor in Business",                fakultet:"EFZG",            grad:"Zagreb",  prag:360.8, polje:"Ekonomija i pravo" },

  // Farmaceutsko-biokemijski fakultet
  { studij:"Farmacija",                           fakultet:"Farmaceutski",    grad:"Zagreb",  prag:673.8, polje:"Medicina i zdravstvo" },
  { studij:"Medicinska biokemija",                fakultet:"Farmaceutski",    grad:"Zagreb",  prag:717, polje:"Medicina i zdravstvo" },
  { studij:"Pharmacy (engleski)",                 fakultet:"Farmaceutski",    grad:"Zagreb",  prag:833.4, polje:"Medicina i zdravstvo" },

  // FER
  { studij:"Elektrotehnika i IT i Računarstvo",   fakultet:"FER",             grad:"Zagreb",  prag:739.2, polje:"Tehnika i IT" },
  { studij:"Elektrotehnika i IT (engleski)",      fakultet:"FER",             grad:"Zagreb",  prag:598.7, polje:"Tehnika i IT" },

  // Fakultet filozofije i religijskih znanosti
  { studij:"Filozofija (FFRZG)",                  fakultet:"FFRZG",           grad:"Zagreb",  prag:341.6, polje:"Društvene i humanističke" },

  // Filozofski fakultet (FFZG)
  { studij:"Psihologija",                         fakultet:"FFZG",            grad:"Zagreb",  prag:761.2, polje:"Društvene i humanističke" },
  { studij:"Indologija",                          fakultet:"FFZG",            grad:"Zagreb",  prag:776.1, polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"FFZG",            grad:"Zagreb",  prag:708.1, polje:"Društvene i humanističke" },
  { studij:"Anglistika",                          fakultet:"FFZG",            grad:"Zagreb",  prag:692.9, polje:"Društvene i humanističke" },
  { studij:"Informacijske znanosti",              fakultet:"FFZG",            grad:"Zagreb",  prag:601.5, polje:"Tehnika i IT" },
  { studij:"Španjolski jezik i književnost",      fakultet:"FFZG",            grad:"Zagreb",  prag:667.5, polje:"Društvene i humanističke" },
  { studij:"Japanologija",                        fakultet:"FFZG",            grad:"Zagreb",  prag:655.5, polje:"Društvene i humanističke" },
  { studij:"Komparativna književnost",            fakultet:"FFZG",            grad:"Zagreb",  prag:644.9, polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"FFZG",            grad:"Zagreb",  prag:648.3, polje:"Društvene i humanističke" },
  { studij:"Arheologija",                         fakultet:"FFZG",            grad:"Zagreb",  prag:640.7, polje:"Društvene i humanističke" },
  { studij:"Latinski jezik i književnost",        fakultet:"FFZG",            grad:"Zagreb",  prag:629.5, polje:"Društvene i humanističke" },
  { studij:"Antropologija",                       fakultet:"FFZG",            grad:"Zagreb",  prag:625.2, polje:"Društvene i humanističke" },
  { studij:"Kroatistika",                         fakultet:"FFZG",            grad:"Zagreb",  prag:538.1, polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"FFZG",            grad:"Zagreb",  prag:584.1, polje:"Društvene i humanističke" },
  { studij:"Etnologija i kulturna antropologija", fakultet:"FFZG",            grad:"Zagreb",  prag:580.3, polje:"Društvene i humanističke" },
  { studij:"Turkologija",                         fakultet:"FFZG",            grad:"Zagreb",  prag:578.6, polje:"Društvene i humanističke" },
  { studij:"Talijanistika",                       fakultet:"FFZG",            grad:"Zagreb",  prag:570.9, polje:"Društvene i humanističke" },
  { studij:"Južnoslavenski studiji",              fakultet:"FFZG",            grad:"Zagreb",  prag:593.7, polje:"Društvene i humanističke" },
  { studij:"Poljski jezik i književnost",         fakultet:"FFZG",            grad:"Zagreb",  prag:583.9, polje:"Društvene i humanističke" },
  { studij:"Slovački jezik i književnost",        fakultet:"FFZG",            grad:"Zagreb",  prag:550.4, polje:"Društvene i humanističke" },
  { studij:"Sinologija",                          fakultet:"FFZG",            grad:"Zagreb",  prag:525.1, polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFZG",            grad:"Zagreb",  prag:555.9, polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"FFZG",            grad:"Zagreb",  prag:510.8, polje:"Društvene i humanističke" },
  { studij:"Nederlandistika",                     fakultet:"FFZG",            grad:"Zagreb",  prag:497.1, polje:"Društvene i humanističke" },
  { studij:"Germanistika",                        fakultet:"FFZG",            grad:"Zagreb",  prag:377.4, polje:"Društvene i humanističke" },
  { studij:"Portugalski jezik i književnost",     fakultet:"FFZG",            grad:"Zagreb",  prag:377.4, polje:"Društvene i humanističke" },
  { studij:"Lingvistika",                         fakultet:"FFZG",            grad:"Zagreb",  prag:271.2, polje:"Društvene i humanističke" },
  { studij:"Češki jezik i književnost",           fakultet:"FFZG",            grad:"Zagreb",  prag:271.2, polje:"Društvene i humanističke" },
  { studij:"Francuski jezik i književnost",       fakultet:"FFZG",            grad:"Zagreb",  prag:245.4, polje:"Društvene i humanističke" },
  { studij:"Fonetika",                            fakultet:"FFZG",            grad:"Zagreb",  prag:245.4, polje:"Društvene i humanističke" },
  { studij:"Ruski jezik i književnost",           fakultet:"FFZG",            grad:"Zagreb",  prag:191.4, polje:"Društvene i humanističke" },
  { studij:"Švedski jezik i kultura",             fakultet:"FFZG",            grad:"Zagreb",  prag:191.4, polje:"Društvene i humanističke" },

  // Fakultet hrvatskih studija
  { studij:"Psihologija (Hrv. studiji)",          fakultet:"Hrv. studiji",    grad:"Zagreb",  prag:715.4, polje:"Društvene i humanističke" },
  { studij:"Komunikologija",                      fakultet:"Hrv. studiji",    grad:"Zagreb",  prag:592.3, polje:"Društvene i humanističke" },
  { studij:"Sociologija (Hrv. studiji)",          fakultet:"Hrv. studiji",    grad:"Zagreb",  prag:623.8, polje:"Društvene i humanističke" },
  { studij:"Kroatologija",                        fakultet:"Hrv. studiji",    grad:"Zagreb",  prag:611.9, polje:"Društvene i humanističke" },

  // FKIT
  { studij:"Kemijsko inženjerstvo",               fakultet:"FKIT",            grad:"Zagreb",  prag:469.5, polje:"Tehnika i IT" },
  { studij:"Kemija i inženjerstvo materijala",    fakultet:"FKIT",            grad:"Zagreb",  prag:327.7, polje:"Prirodne znanosti" },
  { studij:"Primijenjena kemija",                 fakultet:"FKIT",            grad:"Zagreb",  prag:302.2, polje:"Prirodne znanosti" },
  { studij:"Ekoinženjerstvo",                     fakultet:"FKIT",            grad:"Zagreb",  prag:252, polje:"Prirodne znanosti" },

  // FOI — Varaždin
  { studij:"Informacijski i poslovni sustavi",    fakultet:"FOI",             grad:"Varaždin", prag:298.2, polje:"Tehnika i IT" },
  { studij:"IT i digitalizacija poslovanja",      fakultet:"FOI",             grad:"Varaždin", prag:477.5, polje:"Tehnika i IT" },
  { studij:"Ekonomika poduzetništva",             fakultet:"FOI",             grad:"Varaždin", prag:317.7, polje:"Ekonomija i pravo" },

  // FPZG
  { studij:"Novinarstvo",                         fakultet:"FPZG",            grad:"Zagreb",  prag:623.3, polje:"Društvene i humanističke" },
  { studij:"Politologija",                        fakultet:"FPZG",            grad:"Zagreb",  prag:615.9, polje:"Društvene i humanističke" },

  // FPZ
  { studij:"Aeronautika (civilni pilot)",         fakultet:"FPZ",             grad:"Zagreb",  prag:515.5, polje:"Tehnika i IT" },
  { studij:"Aeronautika (vojni pilot)",           fakultet:"FPZ",             grad:"Zagreb",  prag:545.1, polje:"Tehnika i IT" },
  { studij:"Aeronautika (kontrola prometa)",      fakultet:"FPZ",             grad:"Zagreb",  prag:430.4, polje:"Tehnika i IT" },
  { studij:"Logistika",                           fakultet:"FPZ",             grad:"Zagreb",  prag:354.2, polje:"Tehnika i IT" },
  { studij:"Promet",                              fakultet:"FPZ",             grad:"Zagreb",  prag:277.7, polje:"Tehnika i IT" },

  // FSB
  { studij:"Zrakoplovno inženjerstvo",            fakultet:"FSB",             grad:"Zagreb",  prag:711.8, polje:"Tehnika i IT" },
  { studij:"Mehatronika i robotika",              fakultet:"FSB",             grad:"Zagreb",  prag:686.1, polje:"Tehnika i IT" },
  { studij:"Strojarstvo",                         fakultet:"FSB",             grad:"Zagreb",  prag:518.1, polje:"Tehnika i IT" },
  { studij:"Brodogradnja",                        fakultet:"FSB",             grad:"Zagreb",  prag:423.2, polje:"Tehnika i IT" },

  // Fakultet šumarstva i drvne tehnologije
  { studij:"Drvna tehnologija",                   fakultet:"Šumarski",        grad:"Zagreb",  prag:477.2, polje:"Prirodne znanosti" },
  { studij:"Urbano šumarstvo",                    fakultet:"Šumarski",        grad:"Zagreb",  prag:432.5, polje:"Prirodne znanosti" },
  { studij:"Šumarstvo",                           fakultet:"Šumarski",        grad:"Zagreb",  prag:277.2, polje:"Prirodne znanosti" },
  { studij:"Drvna tehnologija (stručni)",         fakultet:"Šumarski",        grad:"Vinkovci", prag:270, polje:"Prirodne znanosti" },

  // Geodetski fakultet
  { studij:"Geodezija i geoinformatika",          fakultet:"Geodetski",       grad:"Zagreb",  prag:540.1, polje:"Tehnika i IT" },

  // Geotehnički fakultet — Varaždin
  { studij:"Inženjerstvo okoliša",                fakultet:"Geotehnički",     grad:"Varaždin", prag:400.1, polje:"Prirodne znanosti" },

  // Grafički fakultet
  { studij:"Grafička tehnologija (Dizajn)",       fakultet:"Grafički",        grad:"Zagreb",  prag:598.1, polje:"Umjetnost i mediji" },
  { studij:"Grafička tehnologija (Tehničko-teh.)",fakultet:"Grafički",        grad:"Zagreb",  prag:249.4, polje:"Tehnika i IT" },

  // Građevinski fakultet Zagreb
  { studij:"Građevinarstvo",                      fakultet:"Građevinski Zg",  grad:"Zagreb",  prag:619.4, polje:"Graditeljstvo i arhitektura" },

  // KIF Zagreb
  { studij:"Izobrazba trenera (Kondicijska priprema)", fakultet:"KIF",        grad:"Zagreb",  prag:612.3, polje:"Kineziologija i sport" },
  { studij:"Izobrazba trenera (Fitnes)",         fakultet:"KIF",             grad:"Zagreb",  prag:582.7, polje:"Kineziologija i sport" },
  { studij:"Kineziologija",                       fakultet:"KIF",             grad:"Zagreb",  prag:468.2, polje:"Kineziologija i sport" },

  // Katolički bogoslovni fakultet Zagreb
  { studij:"Teološko-religijske znanosti",        fakultet:"KBF Zagreb",      grad:"Zagreb",  prag:557, polje:"Društvene i humanističke" },
  { studij:"Filozofsko-teološki studij",          fakultet:"KBF Zagreb",      grad:"Zagreb",  prag:503, polje:"Društvene i humanističke" },
  { studij:"Crkvena glazba",                      fakultet:"KBF Zagreb",      grad:"Zagreb",  prag:583.4, polje:"Umjetnost i mediji" },

  // Medicinski fakultet Zagreb (MEF)
  { studij:"Medicina",                            fakultet:"MEF",             grad:"Zagreb",  prag:654.3, polje:"Medicina i zdravstvo" },
  { studij:"Medicina (engleski)",                 fakultet:"MEF",             grad:"Zagreb",  prag:508.3, polje:"Medicina i zdravstvo" },


  // Muzička akademija Zagreb
  { studij:"Glazbena pedagogija (MA)",            fakultet:"Muzička akademija",grad:"Zagreb", prag:718.1, polje:"Umjetnost i mediji" },
  { studij:"Pjevanje (MA)",                       fakultet:"Muzička akademija",grad:"Zagreb", prag:709.8, polje:"Umjetnost i mediji" },
  { studij:"Teorija glazbe",                      fakultet:"Muzička akademija",grad:"Zagreb", prag:707.8, polje:"Umjetnost i mediji" },
  { studij:"Muzikologija",                        fakultet:"Muzička akademija",grad:"Zagreb", prag:623.4, polje:"Umjetnost i mediji" },
  { studij:"Kompozicija",                         fakultet:"Muzička akademija",grad:"Zagreb", prag:691, polje:"Umjetnost i mediji" },
  { studij:"Dirigiranje",                         fakultet:"Muzička akademija",grad:"Zagreb", prag:880, polje:"Umjetnost i mediji" },
  { studij:"Studij za instrumentaliste (Klavir)", fakultet:"Muzička akademija",grad:"Zagreb", prag:730, polje:"Umjetnost i mediji" },
  { studij:"Studij za instrumentaliste (Violina)",fakultet:"Muzička akademija",grad:"Zagreb", prag:783, polje:"Umjetnost i mediji" },
  { studij:"Studij za instrumentaliste (Gitara)", fakultet:"Muzička akademija",grad:"Zagreb", prag:707.4, polje:"Umjetnost i mediji" },

  // PMF Zagreb
  { studij:"Matematika",                          fakultet:"PMF",             grad:"Zagreb",  prag:549.6, polje:"Prirodne znanosti" },
  { studij:"Fizika",                              fakultet:"PMF",             grad:"Zagreb",  prag:519.5, polje:"Prirodne znanosti" },
  { studij:"Kemija",                              fakultet:"PMF",             grad:"Zagreb",  prag:366.4, polje:"Prirodne znanosti" },
  { studij:"Biologija",                           fakultet:"PMF",             grad:"Zagreb",  prag:644.5, polje:"Prirodne znanosti" },
  { studij:"Molekularna biologija",               fakultet:"PMF",             grad:"Zagreb",  prag:739.1, polje:"Prirodne znanosti" },
  { studij:"Geografija",                          fakultet:"PMF",             grad:"Zagreb",  prag:457.7, polje:"Prirodne znanosti" },

  // Pravni fakultet Zagreb
  { studij:"Pravo",                               fakultet:"Pravni Zg",       grad:"Zagreb",  prag:301.4, polje:"Ekonomija i pravo" },
  { studij:"Socijalni rad",                       fakultet:"Pravni Zg",       grad:"Zagreb",  prag:542.9, polje:"Ekonomija i pravo" },
  { studij:"Javna uprava",                       fakultet:"Pravni Zg",       grad:"Zagreb",  prag:481.6, polje:"Ekonomija i pravo" },
  { studij:"Porezni studij",                     fakultet:"Pravni Zg",       grad:"Zagreb",  prag:478.2, polje:"Ekonomija i pravo" },

  // Stomatološki fakultet
  { studij:"Dentalna medicina",                  fakultet:"SFZG",            grad:"Zagreb",  prag:714, polje:"Medicina i zdravstvo" },

  // Veterinarski fakultet
  { studij:"Veterinarska medicina",               fakultet:"Veterinarski",    grad:"Zagreb",  prag:503.6, polje:"Medicina i zdravstvo" },

  // Vojni studiji
  { studij:"Vojno inženjerstvo",                  fakultet:"SSNO",            grad:"Zagreb",  prag:549.1, polje:"Tehnika i IT" },
  { studij:"Vojno vođenje i upravljanje",         fakultet:"SSNO",            grad:"Zagreb",  prag:461.9, polje:"Tehnika i IT" },

  /* ══════════════════════════════════════════════════════════
     ZAGREB — privatna sveučilišta i veleučilišta
  ══════════════════════════════════════════════════════════ */

  // Hrvatsko katoličko sveučilište (HKS)
  { studij:"Psihologija (HKS)",                   fakultet:"HKS",             grad:"Zagreb",  prag:728.4, polje:"Društvene i humanističke" },
  { studij:"Komunikologija (HKS)",                fakultet:"HKS",             grad:"Zagreb",  prag:636.7, polje:"Društvene i humanističke" },
  { studij:"Medicina (HKS)",                      fakultet:"HKS",             grad:"Zagreb",  prag:604.4, polje:"Medicina i zdravstvo" },
  { studij:"Pravo (HKS)",                         fakultet:"HKS",             grad:"Zagreb",  prag:595, polje:"Ekonomija i pravo" },
  { studij:"Sestrinstvo (HKS)",                   fakultet:"HKS",             grad:"Zagreb",  prag:532.8, polje:"Medicina i zdravstvo" },
  { studij:"Računarstvo za društvene primjene",   fakultet:"HKS",             grad:"Zagreb",  prag:474.2, polje:"Tehnika i IT" },
  { studij:"Sociologija (HKS)",                   fakultet:"HKS",             grad:"Zagreb",  prag:354.7, polje:"Društvene i humanističke" },
  { studij:"Povijest (HKS)",                      fakultet:"HKS",             grad:"Zagreb",  prag:439.7, polje:"Društvene i humanističke" },

  // Libertas međunarodno sveučilište
  { studij:"Međunarodni odnosi",                  fakultet:"Libertas",        grad:"Zagreb",  prag:478.9, polje:"Društvene i humanističke" },
  { studij:"Međunarodno poslovanje",              fakultet:"Libertas",        grad:"Zagreb",  prag:373.6, polje:"Ekonomija i pravo" },
  { studij:"Fizioterapija (Libertas)",            fakultet:"Libertas",        grad:"Zagreb",  prag:451.1, polje:"Medicina i zdravstvo" },

  // EFFECTUS veleučilište
  { studij:"Poduzetništvo",                       fakultet:"EFFECTUS",        grad:"Zagreb",  prag:498.2, polje:"Ekonomija i pravo" },
  { studij:"Financije i poslovno pravo",          fakultet:"EFFECTUS",        grad:"Zagreb",  prag:449.4, polje:"Ekonomija i pravo" },

  // Kriminalistika (MUP/Veleučilište)
  { studij:"Kriminalistika",                      fakultet:"Veleučilište krim.",grad:"Zagreb", prag:648.9, polje:"Društvene i humanističke" },

  /* ══════════════════════════════════════════════════════════
     RIJEKA
  ══════════════════════════════════════════════════════════ */

  // APU Rijeka
  { studij:"Likovna pedagogija",                  fakultet:"APU Ri",          grad:"Rijeka",  prag:847.1, polje:"Umjetnost i mediji" },
  { studij:"Grafički dizajn",                     fakultet:"APU Ri",          grad:"Rijeka",  prag:658, polje:"Umjetnost i mediji" },
  { studij:"Gluma i mediji",                      fakultet:"APU Ri",          grad:"Rijeka",  prag:631.7, polje:"Umjetnost i mediji" },
  { studij:"Primijenjena umjetnost",              fakultet:"APU Ri",          grad:"Rijeka",  prag:563.6, polje:"Umjetnost i mediji" },

  // Dentalna medicina Rijeka
  { studij:"Dentalna medicina",                   fakultet:"Dentalni Ri",     grad:"Rijeka",  prag:651.5, polje:"Medicina i zdravstvo" },

  // EFRI
  { studij:"Ekonomija",                           fakultet:"EFRI",            grad:"Rijeka",  prag:488.8, polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija (engleski)",        fakultet:"EFRI",            grad:"Rijeka",  prag:554, polje:"Ekonomija i pravo" },

  // FBRL
  { studij:"Biotehnologija i istraživanje lijekova",fakultet:"FBRL",          grad:"Rijeka",  prag:564.8, polje:"Medicina i zdravstvo" },

  // Filozofski fakultet Rijeka (FFRI)
  { studij:"Psihologija",                         fakultet:"FFRI",            grad:"Rijeka",  prag:744.5, polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"FFRI",            grad:"Rijeka",  prag:699.2, polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFRI",            grad:"Rijeka",  prag:684.2, polje:"Društvene i humanističke" },
  { studij:"Njemački jezik i književnost",        fakultet:"FFRI",            grad:"Rijeka",  prag:658.3, polje:"Društvene i humanističke" },
  { studij:"Talijanski jezik i književnost",      fakultet:"FFRI",            grad:"Rijeka",  prag:597.3, polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFRI",            grad:"Rijeka",  prag:487.5, polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFRI",            grad:"Rijeka",  prag:457.4, polje:"Društvene i humanističke" },
  { studij:"Kulturologija",                       fakultet:"FFRI",            grad:"Rijeka",  prag:374.4, polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"FFRI",            grad:"Rijeka",  prag:379.2, polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"FFRI",            grad:"Rijeka",  prag:379.2, polje:"Društvene i humanističke" },

  // Fizika Rijeka
  { studij:"Fizika",                              fakultet:"Fizički Ri",      grad:"Rijeka",  prag:587.7, polje:"Prirodne znanosti" },

  // FIDIT
  { studij:"Informatika",                         fakultet:"FIDIT",           grad:"Rijeka",  prag:219, polje:"Tehnika i IT" },

  // Građevinski fakultet Rijeka
  { studij:"Građevinarstvo",                      fakultet:"Građevinski Ri",  grad:"Rijeka",  prag:493.2, polje:"Graditeljstvo i arhitektura" },

  // Matematika Rijeka
  { studij:"Matematika",                          fakultet:"Matematički Ri",  grad:"Rijeka",  prag:543.3, polje:"Prirodne znanosti" },

  // Medicinski fakultet Rijeka
  { studij:"Medicina",                            fakultet:"Medicinski Ri",   grad:"Rijeka",  prag:621.9, polje:"Medicina i zdravstvo" },
  { studij:"Medicinsko laboratorijska dijagnostika",fakultet:"Medicinski Ri", grad:"Rijeka",  prag:673.4, polje:"Medicina i zdravstvo" },
  { studij:"Sanitarno inženjerstvo",              fakultet:"Medicinski Ri",   grad:"Rijeka",  prag:414.5, polje:"Medicina i zdravstvo" },
  { studij:"Farmacija",                           fakultet:"Medicinski Ri",   grad:"Rijeka",  prag:618.1, polje:"Medicina i zdravstvo" },

  // Pomorski fakultet Rijeka
  { studij:"Nautika i tehnologija pomorskog prometa",fakultet:"Pomorski Ri",  grad:"Rijeka",  prag:458.3, polje:"Tehnika i IT" },
  { studij:"Logistika i menadžment u pomorstvu",  fakultet:"Pomorski Ri",     grad:"Rijeka",  prag:492.4, polje:"Ekonomija i pravo" },
  { studij:"Promet i mobilnost",                  fakultet:"Pomorski Ri",     grad:"Rijeka",  prag:466.6, polje:"Tehnika i IT" },
  { studij:"Elektroničke i IT tehnologije u pomorstvu",fakultet:"Pomorski Ri",grad:"Rijeka",  prag:459.6, polje:"Tehnika i IT" },

  // FZS Rijeka
  { studij:"Sestrinstvo",                         fakultet:"FZS Ri",          grad:"Rijeka",  prag:513.7, polje:"Medicina i zdravstvo" },
  { studij:"Fizioterapija",                       fakultet:"FZS Ri",          grad:"Rijeka",  prag:525.3, polje:"Medicina i zdravstvo" },
  { studij:"Radiološka tehnologija",              fakultet:"FZS Ri",          grad:"Rijeka",  prag:572.2, polje:"Medicina i zdravstvo" },
  { studij:"Primaljstvo",                         fakultet:"FZS Ri",          grad:"Rijeka",  prag:543.3, polje:"Medicina i zdravstvo" },

  // Opatija (FMTU)
  { studij:"Menadžment održivog razvoja",         fakultet:"FMTU",            grad:"Opatija", prag:527.4, polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija u turizmu",        fakultet:"FMTU",            grad:"Opatija", prag:469, polje:"Ekonomija i pravo" },

  // Karlovac (FZS Rijeka)
  { studij:"Sestrinstvo (izvanredni)",                         fakultet:"FZS Ri (Karlovac)",grad:"Karlovac",prag:578.4,polje:"Medicina i zdravstvo" },

  /* ══════════════════════════════════════════════════════════
     SPLIT
  ══════════════════════════════════════════════════════════ */

  // EFST
  { studij:"Poslovna ekonomija",                  fakultet:"EFST",            grad:"Split",   prag:377, polje:"Ekonomija i pravo" },
  { studij:"Ekonomija",                           fakultet:"EFST",            grad:"Split",   prag:365, polje:"Ekonomija i pravo" },
  { studij:"Turizam",                             fakultet:"EFST",            grad:"Split",   prag:388.1, polje:"Ekonomija i pravo" },

  // FESB
  { studij:"Industrijsko inženjerstvo",           fakultet:"FESB",            grad:"Split",   prag:440.6, polje:"Tehnika i IT" },
  { studij:"Strojarstvo",                         fakultet:"FESB",            grad:"Split",   prag:376.4, polje:"Tehnika i IT" },
  { studij:"Računarstvo",                         fakultet:"FESB",            grad:"Split",   prag:367.6, polje:"Tehnika i IT" },
  { studij:"Elektrotehnika i IT",                 fakultet:"FESB",            grad:"Split",   prag:334.8, polje:"Tehnika i IT" },
  { studij:"Brodogradnja",                        fakultet:"FESB",            grad:"Split",   prag:289.9, polje:"Tehnika i IT" },

  // FGAG Split
  { studij:"Građevinarstvo",                      fakultet:"FGAG",            grad:"Split",   prag:568.1, polje:"Graditeljstvo i arhitektura" },
  { studij:"Geodezija i geoinformatika",          fakultet:"FGAG",            grad:"Split",   prag:518.6, polje:"Tehnika i IT" },
  { studij:"Arhitektura i urbanizam",             fakultet:"FGAG",            grad:"Split",   prag:507.7, polje:"Graditeljstvo i arhitektura" },

  // Filozofski fakultet Split (FFST)
  { studij:"Psychology (engleski)",                         fakultet:"FFST",            grad:"Split",   prag:725.2, polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFST",            grad:"Split",   prag:724.3, polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"FFST",            grad:"Split",   prag:677.9, polje:"Društvene i humanističke" },
  { studij:"Rani i predškolski odgoj",            fakultet:"FFST",            grad:"Split",   prag:605.3, polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFST",            grad:"Split",   prag:570, polje:"Društvene i humanističke" },
  { studij:"Njemački jezik i književnost",        fakultet:"FFST",            grad:"Split",   prag:473.1, polje:"Društvene i humanističke" },
  { studij:"Talijanski jezik i književnost",      fakultet:"FFST",            grad:"Split",   prag:447.5, polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"FFST",            grad:"Split",   prag:428.5, polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"FFST",            grad:"Split",   prag:433.9, polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"FFST",            grad:"Split",   prag:402.7, polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFST",            grad:"Split",   prag:405.8, polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"FFST",            grad:"Split",   prag:399.9, polje:"Društvene i humanističke" },

  // KBF Split
  { studij:"Filozofsko-teološki studij",          fakultet:"KBF Split",       grad:"Split",   prag:602.1, polje:"Društvene i humanističke" },
  { studij:"Teološko-katehetski studij",          fakultet:"KBF Split",       grad:"Split",   prag:554.3, polje:"Društvene i humanističke" },

  // KIF Split
  { studij:"Kineziologija",                       fakultet:"KIF Split",       grad:"Split",   prag:387.1, polje:"Kineziologija i sport" },

  // KTF Split
  { studij:"Kemijska tehnologija (Kem. inž.)",    fakultet:"KTF",             grad:"Split",   prag:421.1, polje:"Prirodne znanosti" },
  { studij:"Kemijska tehnologija (Zaš. okoliša)", fakultet:"KTF",             grad:"Split",   prag:367.7, polje:"Prirodne znanosti" },
  { studij:"Kemija",                              fakultet:"KTF",             grad:"Split",   prag:341.7, polje:"Prirodne znanosti" },
  { studij:"Prehrambena tehnologija",             fakultet:"KTF",             grad:"Split",   prag:318.4, polje:"Prirodne znanosti" },

  // Medicinski fakultet Split
  { studij:"Medicina",                            fakultet:"Medicinski St",   grad:"Split",   prag:642.4, polje:"Medicina i zdravstvo" },
  { studij:"Dentalna medicina",                   fakultet:"Medicinski St",   grad:"Split",   prag:673.1, polje:"Medicina i zdravstvo" },
  { studij:"Farmacija",                           fakultet:"Medicinski St",   grad:"Split",   prag:660.8, polje:"Medicina i zdravstvo" },

  // Pravni fakultet Split
  { studij:"Pravo",                               fakultet:"Pravni St",       grad:"Split",   prag:269.8, polje:"Ekonomija i pravo" },

  // FZZ Split
  { studij:"Fizioterapija",                       fakultet:"FZZ Split",       grad:"Split",   prag:596.1, polje:"Medicina i zdravstvo" },
  { studij:"Radiološka tehnologija",              fakultet:"FZZ Split",       grad:"Split",   prag:588, polje:"Medicina i zdravstvo" },
  { studij:"Medicinsko laboratorijska dijagnostika",fakultet:"FZZ Split",     grad:"Split",   prag:566.7, polje:"Medicina i zdravstvo" },
  { studij:"Sestrinstvo",                         fakultet:"FZZ Split",       grad:"Split",   prag:400, polje:"Medicina i zdravstvo" },
  { studij:"Primaljstvo",                         fakultet:"FZZ Split",       grad:"Split",   prag:430, polje:"Medicina i zdravstvo" },

  /* ══════════════════════════════════════════════════════════
     OSIJEK
  ══════════════════════════════════════════════════════════ */

  // AUK Osijek
  { studij:"Pjevanje",                            fakultet:"AUK Osijek",      grad:"Osijek",  prag:855.9, polje:"Umjetnost i mediji" },
  { studij:"Gluma i lutkarstvo",                  fakultet:"AUK Osijek",      grad:"Osijek",  prag:725.2, polje:"Umjetnost i mediji" },
  { studij:"Dizajn za kazalište, film i TV",      fakultet:"AUK Osijek",      grad:"Osijek",  prag:619.3, polje:"Umjetnost i mediji" },
  { studij:"Glazbena pedagogija (Osijek)",        fakultet:"AUK Osijek",      grad:"Osijek",  prag:594.9, polje:"Umjetnost i mediji" },
  { studij:"Kultura, mediji i menadžment",        fakultet:"AUK Osijek",      grad:"Osijek",  prag:607.8, polje:"Umjetnost i mediji" },
  { studij:"Likovna kultura (Osijek)",            fakultet:"AUK Osijek",      grad:"Osijek",  prag:510.8, polje:"Umjetnost i mediji" },

  // EFOS
  { studij:"Ekonomija i poslovna ekonomija",      fakultet:"EFOS",            grad:"Osijek",  prag:386.1, polje:"Ekonomija i pravo" },

  // FAZOS
  { studij:"Poljoprivreda (Hortikultura)",        fakultet:"FAZOS",           grad:"Osijek",  prag:515.5, polje:"Prirodne znanosti" },
  { studij:"Poljoprivreda (Zootehnika)",          fakultet:"FAZOS",           grad:"Osijek",  prag:503.3, polje:"Prirodne znanosti" },
  { studij:"Poljoprivreda (Bilinogojstvo)",       fakultet:"FAZOS",           grad:"Osijek",  prag:464.6, polje:"Prirodne znanosti" },
  { studij:"Poljoprivreda (Agroekonomika)",       fakultet:"FAZOS",           grad:"Osijek",  prag:412, polje:"Ekonomija i pravo" },
  { studij:"Poljoprivreda (Mehanizacija)",        fakultet:"FAZOS",           grad:"Osijek",  prag:363.7, polje:"Tehnika i IT" },

  // FDMZ Osijek
  { studij:"Sestrinstvo",                         fakultet:"FDMZ Os",         grad:"Osijek",  prag:698.9, polje:"Medicina i zdravstvo" },

  // FERIT
  { studij:"Elektrotehnika i IT",                 fakultet:"FERIT",           grad:"Osijek",  prag:444.2, polje:"Tehnika i IT" },
  { studij:"Računarstvo",                         fakultet:"FERIT",           grad:"Osijek",  prag:373.9, polje:"Tehnika i IT" },

  // FFOS
  { studij:"Psihologija",                         fakultet:"FFOS",            grad:"Osijek",  prag:717.6, polje:"Društvene i humanističke" },
  { studij:"Njemački jezik i književnost (Os.)",  fakultet:"FFOS",            grad:"Osijek",  prag:585, polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFOS",            grad:"Osijek",  prag:553.7, polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"FFOS",            grad:"Osijek",  prag:534.1, polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFOS",            grad:"Osijek",  prag:484.3, polje:"Društvene i humanističke" },
  { studij:"Informatologija",                     fakultet:"FFOS",            grad:"Osijek",  prag:427.7, polje:"Tehnika i IT" },
  { studij:"Pedagogija",                          fakultet:"FFOS",            grad:"Osijek",  prag:312.9, polje:"Društvene i humanističke" },

  // FOOZ Osijek
  { studij:"Logopedija",                          fakultet:"FOOZ Os",         grad:"Osijek",  prag:668.3, polje:"Medicina i zdravstvo" },
  { studij:"Edukacijska rehabilitacija",          fakultet:"FOOZ Os",         grad:"Osijek",  prag:654.9, polje:"Medicina i zdravstvo" },
  { studij:"Rani i predškolski odgoj",            fakultet:"FOOZ Os",         grad:"Osijek",  prag:626.4, polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"FOOZ Os",         grad:"Osijek",  prag:546.6, polje:"Društvene i humanističke" },

  // GAFOS
  { studij:"Arhitektura i urbanizam",             fakultet:"GAFOS",           grad:"Osijek",  prag:585.6, polje:"Graditeljstvo i arhitektura" },
  { studij:"Građevinarstvo",                      fakultet:"GAFOS",           grad:"Osijek",  prag:448, polje:"Graditeljstvo i arhitektura" },

  // KBF Đakovo
  { studij:"Filozofsko-teološki studij",          fakultet:"KBF Đakovo",      grad:"Đakovo",  prag:541, polje:"Društvene i humanističke" },

  // KIF Osijek
  { studij:"Kineziologija",                       fakultet:"KIF Os",          grad:"Osijek",  prag:577.1, polje:"Kineziologija i sport" },

  // Medicinski fakultet Osijek
  { studij:"Medicina",                            fakultet:"Medicinski Os",   grad:"Osijek",  prag:680.2, polje:"Medicina i zdravstvo" },
  { studij:"Medicinsko laboratorijska dijagnostika",fakultet:"Medicinski Os", grad:"Osijek",  prag:689, polje:"Medicina i zdravstvo" },
  { studij:"Farmacija",                           fakultet:"Medicinski Os",   grad:"Osijek",  prag:666.4, polje:"Medicina i zdravstvo" },

  // MATHOS
  { studij:"Matematika i računarstvo",            fakultet:"MATHOS",          grad:"Osijek",  prag:339.1, polje:"Prirodne znanosti" },
  { studij:"Matematika (Os.)",                    fakultet:"MATHOS",          grad:"Osijek",  prag:200, polje:"Prirodne znanosti" },
  { studij:"Kemija (Os.)",                        fakultet:"Odjel za kemiju Os.",grad:"Osijek",prag:435.9, polje:"Prirodne znanosti" },
  { studij:"Biologija (Os.)",                     fakultet:"Odjel za biologiju Os.",grad:"Osijek",prag:472.4,polje:"Prirodne znanosti"},
  { studij:"Fizika (Os.)",                        fakultet:"Odjel za fiziku Os.",grad:"Osijek",prag:334.1, polje:"Prirodne znanosti" },

  // Pravni fakultet Osijek
  { studij:"Pravo",                               fakultet:"Pravni Os",       grad:"Osijek",  prag:422.6, polje:"Ekonomija i pravo" },

  /* ══════════════════════════════════════════════════════════
     PULA
  ══════════════════════════════════════════════════════════ */
  { studij:"Kultura i turizam",                   fakultet:"FET Pula",        grad:"Pula",    prag:400.8, polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija",                  fakultet:"FET Pula",        grad:"Pula",    prag:378.3, polje:"Ekonomija i pravo" },
  { studij:"Primijenjena ekonomija",              fakultet:"FET Pula",        grad:"Pula",    prag:369.4, polje:"Ekonomija i pravo" },
  { studij:"Informatika",                         fakultet:"FIPU",            grad:"Pula",    prag:377.8, polje:"Tehnika i IT" },
  { studij:"Jezična i interkulturalna medijacija",fakultet:"FFPU",            grad:"Pula",    prag:674.5, polje:"Društvene i humanističke" },
  { studij:"Talijanski jezik i književnost",      fakultet:"FFPU",            grad:"Pula",    prag:492.9, polje:"Društvene i humanističke" },
  { studij:"Japanski jezik i kultura",            fakultet:"FFPU",            grad:"Pula",    prag:441.1, polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFPU",            grad:"Pula",    prag:596.3, polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFPU",            grad:"Pula",    prag:370.7, polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFPU",            grad:"Pula",    prag:407.2, polje:"Društvene i humanističke" },
  { studij:"Arheologija",                         fakultet:"FFPU",            grad:"Pula",    prag:247.8, polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"FOOZU Pu",        grad:"Pula",    prag:438.3, polje:"Društvene i humanističke" },
  { studij:"Rani i predškolski odgoj (talijanski)",fakultet:"FOOZU Pu",       grad:"Pula",    prag:442.6, polje:"Društvene i humanističke" },
  { studij:"Mehatronika",                         fakultet:"Istarsko veleučilište",grad:"Pula",prag:503.4, polje:"Tehnika i IT" },
  { studij:"Sestrinstvo",                         fakultet:"Medicinski Pu",   grad:"Pula",    prag:374.3, polje:"Medicina i zdravstvo" },
  { studij:"Znanost o moru",                      fakultet:"FPZ Pu",          grad:"Pula",    prag:269.1, polje:"Prirodne znanosti" },
  { studij:"Glazbena pedagogija (Pula)",          fakultet:"Muzička akademija Pu",grad:"Pula", prag:738.2, polje:"Umjetnost i mediji" },
  { studij:"Klavir (Pula)",                       fakultet:"Muzička akademija Pu",grad:"Pula", prag:857.5, polje:"Umjetnost i mediji" },
  { studij:"Solo pjevanje (Pula)",                fakultet:"Muzička akademija Pu",grad:"Pula", prag:605.7, polje:"Umjetnost i mediji" },

  /* ══════════════════════════════════════════════════════════
     DUBROVNIK
  ══════════════════════════════════════════════════════════ */
  { studij:"Poslovna ekonomija (IT menadžment)",  fakultet:"EFDU",            grad:"Dubrovnik",prag:490.2, polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija (Marketing)",      fakultet:"EFDU",            grad:"Dubrovnik",prag:373, polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija (Turizam)",        fakultet:"EFDU",            grad:"Dubrovnik",prag:399.5, polje:"Ekonomija i pravo" },
  { studij:"Primijenjeno računarstvo",            fakultet:"FEPR Du",         grad:"Dubrovnik",prag:361.5, polje:"Tehnika i IT" },
  { studij:"Elektrotehnika i pomorstvo",          fakultet:"FEPR Du",         grad:"Dubrovnik",prag:332.2, polje:"Tehnika i IT" },
  { studij:"Mediji i kultura društva",            fakultet:"FMOJ Du",         grad:"Dubrovnik",prag:425.2, polje:"Društvene i humanističke" },
  { studij:"Povijest Jadrana i Mediterana",       fakultet:"Humanistički Du", grad:"Dubrovnik",prag:615.4, polje:"Društvene i humanističke" },
  { studij:"Konzervacija-restauracija",           fakultet:"Odjel za um. Du", grad:"Dubrovnik",prag:644.5, polje:"Umjetnost i mediji" },
  { studij:"Nautika",                             fakultet:"Pomorski Du",     grad:"Dubrovnik",prag:295.6, polje:"Tehnika i IT" },
  { studij:"Brodostrojarstvo",                    fakultet:"Pomorski Du",     grad:"Dubrovnik",prag:324, polje:"Tehnika i IT" },

  /* ══════════════════════════════════════════════════════════
     ZADAR
  ══════════════════════════════════════════════════════════ */
  { studij:"Psihologija",                         fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:699.4, polje:"Društvene i humanističke" },
  { studij:"Menadžment",                          fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:556, polje:"Ekonomija i pravo" },
  { studij:"Anglistika",                          fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:515.9, polje:"Društvene i humanističke" },
  { studij:"Arheologija",                         fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:495.3, polje:"Društvene i humanističke" },
  { studij:"Primijenjena ekologija u poljoprivredi",fakultet:"Sveučilište Zadar",grad:"Zadar",prag:480.2, polje:"Prirodne znanosti" },
  { studij:"Podvodne znanosti i tehnologije",     fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:493, polje:"Prirodne znanosti" },
  { studij:"Talijanski jezik i književnost",      fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:522.2, polje:"Društvene i humanističke" },
  { studij:"Etnologija i antropologija",          fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:444.2, polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:496, polje:"Društvene i humanističke" },
  { studij:"Francuski jezik i književnost",       fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:547.3, polje:"Društvene i humanističke" },
  { studij:"Geografija",                          fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:506.2, polje:"Prirodne znanosti" },
  { studij:"Njemački jezik i književnost",        fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:515.3, polje:"Društvene i humanističke" },
  { studij:"Španjolski jezik i književnost",      fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:534.4, polje:"Društvene i humanističke" },
  { studij:"Informacijske znanosti",              fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:364, polje:"Tehnika i IT" },
  { studij:"Rani i predškolski odgoj",            fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:534.9, polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:276.6, polje:"Društvene i humanističke" },
  { studij:"Latinski jezik i rimska književnost", fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:627.6, polje:"Društvene i humanističke" },
  { studij:"Grčki jezik i književnost",           fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:604.3, polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:585.4, polje:"Društvene i humanističke" },
  { studij:"Jezik i komunikacija u višejezičnom društvu",fakultet:"Sveučilište Zadar",grad:"Zadar",prag:540.3,polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:522.9, polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:463.8, polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:647.9, polje:"Društvene i humanističke" },
  { studij:"Kultura i turizam",                   fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:383.9, polje:"Ekonomija i pravo" },
  { studij:"Ruski jezik i književnost",           fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:584.8, polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:492.4, polje:"Društvene i humanističke" },
  { studij:"Sestrinstvo",                         fakultet:"Sveučilište Zadar",grad:"Zadar",  prag:444.6, polje:"Medicina i zdravstvo" },

  // Zadar — Gospić
  { studij:"Rani i predškolski odgoj",            fakultet:"Sveučilište Zadar",grad:"Gospić", prag:391.8, polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij (Gospić)",          fakultet:"Sveučilište Zadar",grad:"Gospić", prag:490.2, polje:"Društvene i humanističke" },

  /* ══════════════════════════════════════════════════════════
     ŠIBENIK
  ══════════════════════════════════════════════════════════ */
  { studij:"Energetska učinkovitost i obnovljivi izvori",fakultet:"FER/FSB",  grad:"Šibenik", prag:385.4, polje:"Tehnika i IT" },

  /* ══════════════════════════════════════════════════════════
     SLAVONSKI BROD
  ══════════════════════════════════════════════════════════ */
  { studij:"Ekoinženjerstvo i zaštita prirode",   fakultet:"Biotehnički Sb",  grad:"Slavonski Brod",prag:399.3,polje:"Prirodne znanosti" },
  { studij:"Ekonomija",                           fakultet:"ODHS Sb",         grad:"Slavonski Brod",prag:422.8,polje:"Ekonomija i pravo" },
  { studij:"Učiteljski studij",                   fakultet:"ODHS Sb",         grad:"Slavonski Brod",prag:296.1,polje:"Društvene i humanističke" },

  /* ══════════════════════════════════════════════════════════
     POŽEGA
  ══════════════════════════════════════════════════════════ */
  { studij:"Turizam",                             fakultet:"FTR Požega",      grad:"Požega",  prag:484.2, polje:"Ekonomija i pravo" },
  { studij:"Enogastronomija",                     fakultet:"FTR Požega",      grad:"Požega",  prag:569, polje:"Ekonomija i pravo" },
  { studij:"Elektroničko poslovanje",             fakultet:"FTR Požega",      grad:"Požega",  prag:512, polje:"Tehnika i IT" },
  { studij:"Računovodstvo",                       fakultet:"FTR Požega",      grad:"Požega",  prag:492.7, polje:"Ekonomija i pravo" },

  /* ══════════════════════════════════════════════════════════
     ČAKOVEC
  ══════════════════════════════════════════════════════════ */
  { studij:"Menadžment turizma i sporta",         fakultet:"MeV Čakovec",     grad:"Čakovec", prag:435.2, polje:"Ekonomija i pravo" },
  { studij:"Održivi razvoj",                      fakultet:"MeV Čakovec",     grad:"Čakovec", prag:461.7, polje:"Prirodne znanosti" },

  /* ══════════════════════════════════════════════════════════
     SISAK
  ══════════════════════════════════════════════════════════ */
  { studij:"Metalurgija",                         fakultet:"Metalurški",      grad:"Sisak",   prag:489.4, polje:"Tehnika i IT" },
  { studij:"Sigurnost i zdravlje na radu",        fakultet:"Metalurški",      grad:"Sisak",   prag:435.2, polje:"Tehnika i IT" },
];

export const GODINA_PRAGA = 2025;

export const studijKey = (s) => `${s.studij}_${s.grad}`;

// Spremljeni favoriti i dijeljene poveznice sa starim nazivima studija.
export const STARI_KLJUCEVI = {
  'Kineziologija (Kineziološka edukacija)_Zagreb': 'Kineziologija_Zagreb',
  'Kineziologija (Izobrazba trenera)_Zagreb': 'Izobrazba trenera (Kondicijska priprema)_Zagreb',
  'Psihologija_Split': 'Psychology (engleski)_Split',
  'Sestrinstvo_Karlovac': 'Sestrinstvo (izvanredni)_Karlovac',
  'Drvna tehnologija_Vinkovci': 'Drvna tehnologija (stručni)_Vinkovci',
};
export const trenutniKljuc = (k) => (Object.hasOwn(STARI_KLJUCEVI, k) ? STARI_KLJUCEVI[k] : k);

/* ─── ŠANSA ──────────────────────────────────────────────────────────── */
// "unknown" znači da se bodovi ne smiju usporediti s pragom: formula nije potvrđena ili nešto nije uneseno.
export function getChance(bodovi, prag) {
  if (!Number.isFinite(bodovi) || !Number.isFinite(prag)) return 'unknown';
  const d = bodovi - prag;
  if (d >= 30) return 'high';
  if (d >= -30) return 'mid';
  if (d >= -80) return 'low';
  return 'none';
}

export const uDosegu = (s) => s.chance === 'high' || s.chance === 'mid' || s.chance === 'low';

/** Studij s bodovima, razlikom do praga i šansom. Bez pouzdanog izračuna razlika je null. */
export function ocijeniStudij(studij, rezultati) {
  const k = studijKey(studij);
  const izracun = izracunaj(rezultati, k);
  const usporedivo = izracun.status === 'ok';
  return {
    ...studij, studijKey: k, izracun,
    mojiBodovi: izracun.bodovi,
    diff: usporedivo ? zaokruzi(izracun.bodovi - studij.prag) : null,
    chance: usporedivo ? getChance(izracun.bodovi, studij.prag) : izracun.status === 'uvjet' ? 'none' : 'unknown',
  };
}

export function chanceLabel(c, status) {
  if (status === 'nepotvrdeno') return 'Nepotvrđeno';
  if (status === 'nedostaje') return 'Nepotpun unos';
  if (status === 'uvjet') return 'Uvjet nije ispunjen';
  if (c === 'high') return 'Dobra šansa';
  if (c === 'mid') return 'Granično';
  if (c === 'low') return 'Rizično';
  return 'Premalo bodova';
}

/** Studiji za koje je potvrđena i formula i prag, abecedno. */
export const POTVRDENI_STUDIJI = STUDIJI_2025
  .filter((s) => Object.hasOwn(FORMULE, studijKey(s)))
  .sort((a, b) => a.studij.localeCompare(b.studij, 'hr') || a.grad.localeCompare(b.grad, 'hr'));

/* ─── POLJA I GRADOVI ──────────────────────────────────────────────────── */
export const POLJA = [
  "Sva polja",
  "Medicina i zdravstvo",
  "Tehnika i IT",
  "Prirodne znanosti",
  "Ekonomija i pravo",
  "Društvene i humanističke",
  "Graditeljstvo i arhitektura",
  "Kineziologija i sport",
  "Umjetnost i mediji",
];

export const GRADOVI = [
  "Svi gradovi",
  "Zagreb",
  "Split",
  "Rijeka",
  "Osijek",
  "Varaždin",
  "Pula",
  "Dubrovnik",
  "Zadar",
  "Šibenik",
  "Opatija",
  "Slavonski Brod",
  "Požega",
  "Čakovec",
  "Sisak",
  "Karlovac",
  "Đakovo",
  "Gospić",
  "Vinkovci",
];
