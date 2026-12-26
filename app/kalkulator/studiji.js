// Javni popis studija, bez pragova. Pragovi su u pragovi2025.js, a učeniku ih šalje pragovi/route.js.
// Popis sadrži redovite studije; izvanredni su označeni u nazivu. Kvote za Hrvate izvan RH nisu uključene.

import { FORMULE, izracunaj, naDesetinku } from './bodovanje.js';

export * from './bodovanje.js';

export const STUDIJI = [

  /* ══════════════════════════════════════════════════════════
     ZAGREB — javna sveučilišta
  ══════════════════════════════════════════════════════════ */

  // Agronomski fakultet
  { studij:"Krajobrazna arhitektura",             fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Biljne znanosti",                     fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Agroekologija",                       fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Poljoprivredna tehnika",              fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Agrarna ekonomika",                   fakultet:"Agronomski",      grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Ekološka poljoprivreda",              fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Hortikultura",                        fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Animalne znanosti",                   fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Fitomedicina",                        fakultet:"Agronomski",      grad:"Zagreb", polje:"Prirodne znanosti" },

  // Akademija dramske umjetnosti (ADU)
  { studij:"Filmska i TV režija",                 fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Baletna pedagogija",                  fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Dramaturgija",                        fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Gluma",                               fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Produkcija",                          fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Montaža",                             fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Snimanje",                            fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Kazališna režija",                    fakultet:"ADU",             grad:"Zagreb", polje:"Umjetnost i mediji" },

  // Akademija likovnih umjetnosti (ALU)
  { studij:"Konzerviranje i restauriranje (Kiparstvo)", fakultet:"ALU",       grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Konzerviranje i restauriranje (Slikarstvo)",fakultet:"ALU",       grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Grafika",                             fakultet:"ALU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Kiparstvo",                           fakultet:"ALU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Animirani film",                      fakultet:"ALU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Likovna kultura",                     fakultet:"ALU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Novi mediji",                         fakultet:"ALU",             grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Slikarstvo",                          fakultet:"ALU",             grad:"Zagreb", polje:"Umjetnost i mediji" },

  // Arhitektonski fakultet (AF)
  { studij:"Arhitektura i urbanizam",             fakultet:"AF",              grad:"Zagreb", polje:"Graditeljstvo i arhitektura" },
  { studij:"Dizajn",                              fakultet:"AF",              grad:"Zagreb", polje:"Graditeljstvo i arhitektura" },

  // Edukacijsko-rehabilitacijski fakultet (ERF)
  { studij:"Logopedija",                          fakultet:"ERF",             grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Rehabilitacija",                      fakultet:"ERF",             grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Socijalna pedagogija",                fakultet:"ERF",             grad:"Zagreb", polje:"Medicina i zdravstvo" },

  // Ekonomski fakultet Zagreb (EFZG)
  { studij:"Poslovna ekonomija",                  fakultet:"EFZG",            grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Ekonomija",                           fakultet:"EFZG",            grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Bachelor in Economics",               fakultet:"EFZG",            grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Bachelor in Business",                fakultet:"EFZG",            grad:"Zagreb", polje:"Ekonomija i pravo" },

  // Farmaceutsko-biokemijski fakultet
  { studij:"Farmacija",                           fakultet:"Farmaceutski",    grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Medicinska biokemija",                fakultet:"Farmaceutski",    grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Pharmacy (engleski)",                 fakultet:"Farmaceutski",    grad:"Zagreb", polje:"Medicina i zdravstvo" },

  // FER
  { studij:"Elektrotehnika i IT i Računarstvo",   fakultet:"FER",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Elektrotehnika i IT (engleski)",      fakultet:"FER",             grad:"Zagreb", polje:"Tehnika i IT" },

  // Fakultet filozofije i religijskih znanosti
  { studij:"Filozofija (FFRZG)",                  fakultet:"FFRZG",           grad:"Zagreb", polje:"Društvene i humanističke" },

  // Filozofski fakultet (FFZG)
  { studij:"Psihologija",                         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Indologija",                          fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Anglistika",                          fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Informacijske znanosti",              fakultet:"FFZG",            grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Španjolski jezik i književnost",      fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Japanologija",                        fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Komparativna književnost",            fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Arheologija",                         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Latinski jezik i književnost",        fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Antropologija",                       fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Kroatistika",                         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Etnologija i kulturna antropologija", fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Turkologija",                         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Talijanistika",                       fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Južnoslavenski studiji",              fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Poljski jezik i književnost",         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Slovački jezik i književnost",        fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Sinologija",                          fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Nederlandistika",                     fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Germanistika",                        fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Portugalski jezik i književnost",     fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Lingvistika",                         fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Češki jezik i književnost",           fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Francuski jezik i književnost",       fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Fonetika",                            fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Ruski jezik i književnost",           fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Švedski jezik i kultura",             fakultet:"FFZG",            grad:"Zagreb", polje:"Društvene i humanističke" },

  // Fakultet hrvatskih studija
  { studij:"Psihologija (Hrv. studiji)",          fakultet:"Hrv. studiji",    grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Komunikologija",                      fakultet:"Hrv. studiji",    grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Sociologija (Hrv. studiji)",          fakultet:"Hrv. studiji",    grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Kroatologija",                        fakultet:"Hrv. studiji",    grad:"Zagreb", polje:"Društvene i humanističke" },

  // FKIT
  { studij:"Kemijsko inženjerstvo",               fakultet:"FKIT",            grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Kemija i inženjerstvo materijala",    fakultet:"FKIT",            grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Primijenjena kemija",                 fakultet:"FKIT",            grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Ekoinženjerstvo",                     fakultet:"FKIT",            grad:"Zagreb", polje:"Prirodne znanosti" },

  // FOI — Varaždin
  { studij:"Informacijski i poslovni sustavi",    fakultet:"FOI",             grad:"Varaždin", polje:"Tehnika i IT" },
  { studij:"IT i digitalizacija poslovanja",      fakultet:"FOI",             grad:"Varaždin", polje:"Tehnika i IT" },
  { studij:"Ekonomika poduzetništva",             fakultet:"FOI",             grad:"Varaždin", polje:"Ekonomija i pravo" },

  // FPZG
  { studij:"Novinarstvo",                         fakultet:"FPZG",            grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Politologija",                        fakultet:"FPZG",            grad:"Zagreb", polje:"Društvene i humanističke" },

  // FPZ
  { studij:"Aeronautika (civilni pilot)",         fakultet:"FPZ",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Aeronautika (vojni pilot)",           fakultet:"FPZ",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Aeronautika (kontrola prometa)",      fakultet:"FPZ",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Logistika",                           fakultet:"FPZ",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Promet",                              fakultet:"FPZ",             grad:"Zagreb", polje:"Tehnika i IT" },

  // FSB
  { studij:"Zrakoplovno inženjerstvo",            fakultet:"FSB",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Mehatronika i robotika",              fakultet:"FSB",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Strojarstvo",                         fakultet:"FSB",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Brodogradnja",                        fakultet:"FSB",             grad:"Zagreb", polje:"Tehnika i IT" },

  // Fakultet šumarstva i drvne tehnologije
  { studij:"Drvna tehnologija",                   fakultet:"Šumarski",        grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Urbano šumarstvo",                    fakultet:"Šumarski",        grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Šumarstvo",                           fakultet:"Šumarski",        grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Drvna tehnologija (stručni)",         fakultet:"Šumarski",        grad:"Vinkovci", polje:"Prirodne znanosti" },

  // Geodetski fakultet
  { studij:"Geodezija i geoinformatika",          fakultet:"Geodetski",       grad:"Zagreb", polje:"Tehnika i IT" },

  // Geotehnički fakultet — Varaždin
  { studij:"Inženjerstvo okoliša",                fakultet:"Geotehnički",     grad:"Varaždin", polje:"Prirodne znanosti" },

  // Grafički fakultet
  { studij:"Grafička tehnologija (Dizajn)",       fakultet:"Grafički",        grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Grafička tehnologija (Tehničko-teh.)",fakultet:"Grafički",        grad:"Zagreb", polje:"Tehnika i IT" },

  // Građevinski fakultet Zagreb
  { studij:"Građevinarstvo",                      fakultet:"Građevinski Zg",  grad:"Zagreb", polje:"Graditeljstvo i arhitektura" },

  // KIF Zagreb
  { studij:"Izobrazba trenera (Kondicijska priprema)", fakultet:"KIF",        grad:"Zagreb", polje:"Kineziologija i sport" },
  { studij:"Izobrazba trenera (Fitnes)",         fakultet:"KIF",             grad:"Zagreb", polje:"Kineziologija i sport" },
  { studij:"Kineziologija",                       fakultet:"KIF",             grad:"Zagreb", polje:"Kineziologija i sport" },

  // Katolički bogoslovni fakultet Zagreb
  { studij:"Teološko-religijske znanosti",        fakultet:"KBF Zagreb",      grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Filozofsko-teološki studij",          fakultet:"KBF Zagreb",      grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Crkvena glazba",                      fakultet:"KBF Zagreb",      grad:"Zagreb", polje:"Umjetnost i mediji" },

  // Medicinski fakultet Zagreb (MEF)
  { studij:"Medicina",                            fakultet:"MEF",             grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Medicina (engleski)",                 fakultet:"MEF",             grad:"Zagreb", polje:"Medicina i zdravstvo" },


  // Muzička akademija Zagreb
  { studij:"Glazbena pedagogija (MA)",            fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Pjevanje (MA)",                       fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Teorija glazbe",                      fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Muzikologija",                        fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Kompozicija",                         fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Dirigiranje",                         fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Studij za instrumentaliste (Klavir)", fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Studij za instrumentaliste (Violina)",fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },
  { studij:"Studij za instrumentaliste (Gitara)", fakultet:"Muzička akademija",grad:"Zagreb", polje:"Umjetnost i mediji" },

  // PMF Zagreb
  { studij:"Matematika",                          fakultet:"PMF",             grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Fizika",                              fakultet:"PMF",             grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Kemija",                              fakultet:"PMF",             grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Biologija",                           fakultet:"PMF",             grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Molekularna biologija",               fakultet:"PMF",             grad:"Zagreb", polje:"Prirodne znanosti" },
  { studij:"Geografija",                          fakultet:"PMF",             grad:"Zagreb", polje:"Prirodne znanosti" },

  // Pravni fakultet Zagreb
  { studij:"Pravo",                               fakultet:"Pravni Zg",       grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Socijalni rad",                       fakultet:"Pravni Zg",       grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Javna uprava",                       fakultet:"Pravni Zg",       grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Porezni studij",                     fakultet:"Pravni Zg",       grad:"Zagreb", polje:"Ekonomija i pravo" },

  // Stomatološki fakultet
  { studij:"Dentalna medicina",                  fakultet:"SFZG",            grad:"Zagreb", polje:"Medicina i zdravstvo" },

  // Veterinarski fakultet
  { studij:"Veterinarska medicina",               fakultet:"Veterinarski",    grad:"Zagreb", polje:"Medicina i zdravstvo" },

  // Vojni studiji
  { studij:"Vojno inženjerstvo",                  fakultet:"SSNO",            grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Vojno vođenje i upravljanje",         fakultet:"SSNO",            grad:"Zagreb", polje:"Tehnika i IT" },

  /* ══════════════════════════════════════════════════════════
     ZAGREB — privatna sveučilišta i veleučilišta
  ══════════════════════════════════════════════════════════ */

  // Hrvatsko katoličko sveučilište (HKS)
  { studij:"Psihologija (HKS)",                   fakultet:"HKS",             grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Komunikologija (HKS)",                fakultet:"HKS",             grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Medicina (HKS)",                      fakultet:"HKS",             grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Pravo (HKS)",                         fakultet:"HKS",             grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Sestrinstvo (HKS)",                   fakultet:"HKS",             grad:"Zagreb", polje:"Medicina i zdravstvo" },
  { studij:"Računarstvo za društvene primjene",   fakultet:"HKS",             grad:"Zagreb", polje:"Tehnika i IT" },
  { studij:"Sociologija (HKS)",                   fakultet:"HKS",             grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Povijest (HKS)",                      fakultet:"HKS",             grad:"Zagreb", polje:"Društvene i humanističke" },

  // Libertas međunarodno sveučilište
  { studij:"Međunarodni odnosi",                  fakultet:"Libertas",        grad:"Zagreb", polje:"Društvene i humanističke" },
  { studij:"Međunarodno poslovanje",              fakultet:"Libertas",        grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Fizioterapija (Libertas)",            fakultet:"Libertas",        grad:"Zagreb", polje:"Medicina i zdravstvo" },

  // EFFECTUS veleučilište
  { studij:"Poduzetništvo",                       fakultet:"EFFECTUS",        grad:"Zagreb", polje:"Ekonomija i pravo" },
  { studij:"Financije i poslovno pravo",          fakultet:"EFFECTUS",        grad:"Zagreb", polje:"Ekonomija i pravo" },

  // Kriminalistika (MUP/Veleučilište)
  { studij:"Kriminalistika",                      fakultet:"Veleučilište krim.",grad:"Zagreb", polje:"Društvene i humanističke" },

  /* ══════════════════════════════════════════════════════════
     RIJEKA
  ══════════════════════════════════════════════════════════ */

  // APU Rijeka
  { studij:"Likovna pedagogija",                  fakultet:"APU Ri",          grad:"Rijeka", polje:"Umjetnost i mediji" },
  { studij:"Grafički dizajn",                     fakultet:"APU Ri",          grad:"Rijeka", polje:"Umjetnost i mediji" },
  { studij:"Gluma i mediji",                      fakultet:"APU Ri",          grad:"Rijeka", polje:"Umjetnost i mediji" },
  { studij:"Primijenjena umjetnost",              fakultet:"APU Ri",          grad:"Rijeka", polje:"Umjetnost i mediji" },

  // Dentalna medicina Rijeka
  { studij:"Dentalna medicina",                   fakultet:"Dentalni Ri",     grad:"Rijeka", polje:"Medicina i zdravstvo" },

  // EFRI
  { studij:"Ekonomija",                           fakultet:"EFRI",            grad:"Rijeka", polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija (engleski)",        fakultet:"EFRI",            grad:"Rijeka", polje:"Ekonomija i pravo" },

  // FBRL
  { studij:"Biotehnologija i istraživanje lijekova",fakultet:"FBRL",          grad:"Rijeka", polje:"Medicina i zdravstvo" },

  // Filozofski fakultet Rijeka (FFRI)
  { studij:"Psihologija",                         fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Njemački jezik i književnost",        fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Talijanski jezik i književnost",      fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Kulturologija",                       fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"FFRI",            grad:"Rijeka", polje:"Društvene i humanističke" },

  // Fizika Rijeka
  { studij:"Fizika",                              fakultet:"Fizički Ri",      grad:"Rijeka", polje:"Prirodne znanosti" },

  // FIDIT
  { studij:"Informatika",                         fakultet:"FIDIT",           grad:"Rijeka", polje:"Tehnika i IT" },

  // Građevinski fakultet Rijeka
  { studij:"Građevinarstvo",                      fakultet:"Građevinski Ri",  grad:"Rijeka", polje:"Graditeljstvo i arhitektura" },

  // Matematika Rijeka
  { studij:"Matematika",                          fakultet:"Matematički Ri",  grad:"Rijeka", polje:"Prirodne znanosti" },

  // Medicinski fakultet Rijeka
  { studij:"Medicina",                            fakultet:"Medicinski Ri",   grad:"Rijeka", polje:"Medicina i zdravstvo" },
  { studij:"Medicinsko laboratorijska dijagnostika",fakultet:"Medicinski Ri", grad:"Rijeka", polje:"Medicina i zdravstvo" },
  { studij:"Sanitarno inženjerstvo",              fakultet:"Medicinski Ri",   grad:"Rijeka", polje:"Medicina i zdravstvo" },
  { studij:"Farmacija",                           fakultet:"Medicinski Ri",   grad:"Rijeka", polje:"Medicina i zdravstvo" },

  // Pomorski fakultet Rijeka
  { studij:"Nautika i tehnologija pomorskog prometa",fakultet:"Pomorski Ri",  grad:"Rijeka", polje:"Tehnika i IT" },
  { studij:"Logistika i menadžment u pomorstvu",  fakultet:"Pomorski Ri",     grad:"Rijeka", polje:"Ekonomija i pravo" },
  { studij:"Promet i mobilnost",                  fakultet:"Pomorski Ri",     grad:"Rijeka", polje:"Tehnika i IT" },
  { studij:"Elektroničke i IT tehnologije u pomorstvu",fakultet:"Pomorski Ri",grad:"Rijeka", polje:"Tehnika i IT" },

  // FZS Rijeka
  { studij:"Sestrinstvo",                         fakultet:"FZS Ri",          grad:"Rijeka", polje:"Medicina i zdravstvo" },
  { studij:"Fizioterapija",                       fakultet:"FZS Ri",          grad:"Rijeka", polje:"Medicina i zdravstvo" },
  { studij:"Radiološka tehnologija",              fakultet:"FZS Ri",          grad:"Rijeka", polje:"Medicina i zdravstvo" },
  { studij:"Primaljstvo",                         fakultet:"FZS Ri",          grad:"Rijeka", polje:"Medicina i zdravstvo" },

  // Opatija (FMTU)
  { studij:"Menadžment održivog razvoja",         fakultet:"FMTU",            grad:"Opatija", polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija u turizmu",        fakultet:"FMTU",            grad:"Opatija", polje:"Ekonomija i pravo" },

  // Karlovac (FZS Rijeka)
  { studij:"Sestrinstvo (izvanredni)",                         fakultet:"FZS Ri (Karlovac)",grad:"Karlovac", polje:"Medicina i zdravstvo" },

  /* ══════════════════════════════════════════════════════════
     SPLIT
  ══════════════════════════════════════════════════════════ */

  // EFST
  { studij:"Poslovna ekonomija",                  fakultet:"EFST",            grad:"Split", polje:"Ekonomija i pravo" },
  { studij:"Ekonomija",                           fakultet:"EFST",            grad:"Split", polje:"Ekonomija i pravo" },
  { studij:"Turizam",                             fakultet:"EFST",            grad:"Split", polje:"Ekonomija i pravo" },

  // FESB
  { studij:"Industrijsko inženjerstvo",           fakultet:"FESB",            grad:"Split", polje:"Tehnika i IT" },
  { studij:"Strojarstvo",                         fakultet:"FESB",            grad:"Split", polje:"Tehnika i IT" },
  { studij:"Računarstvo",                         fakultet:"FESB",            grad:"Split", polje:"Tehnika i IT" },
  { studij:"Elektrotehnika i IT",                 fakultet:"FESB",            grad:"Split", polje:"Tehnika i IT" },
  { studij:"Brodogradnja",                        fakultet:"FESB",            grad:"Split", polje:"Tehnika i IT" },

  // FGAG Split
  { studij:"Građevinarstvo",                      fakultet:"FGAG",            grad:"Split", polje:"Graditeljstvo i arhitektura" },
  { studij:"Geodezija i geoinformatika",          fakultet:"FGAG",            grad:"Split", polje:"Tehnika i IT" },
  { studij:"Arhitektura i urbanizam",             fakultet:"FGAG",            grad:"Split", polje:"Graditeljstvo i arhitektura" },

  // Filozofski fakultet Split (FFST)
  { studij:"Psychology (engleski)",                         fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Rani i predškolski odgoj",            fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Njemački jezik i književnost",        fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Talijanski jezik i književnost",      fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"FFST",            grad:"Split", polje:"Društvene i humanističke" },

  // KBF Split
  { studij:"Filozofsko-teološki studij",          fakultet:"KBF Split",       grad:"Split", polje:"Društvene i humanističke" },
  { studij:"Teološko-katehetski studij",          fakultet:"KBF Split",       grad:"Split", polje:"Društvene i humanističke" },

  // KIF Split
  { studij:"Kineziologija",                       fakultet:"KIF Split",       grad:"Split", polje:"Kineziologija i sport" },

  // KTF Split
  { studij:"Kemijska tehnologija (Kem. inž.)",    fakultet:"KTF",             grad:"Split", polje:"Prirodne znanosti" },
  { studij:"Kemijska tehnologija (Zaš. okoliša)", fakultet:"KTF",             grad:"Split", polje:"Prirodne znanosti" },
  { studij:"Kemija",                              fakultet:"KTF",             grad:"Split", polje:"Prirodne znanosti" },
  { studij:"Prehrambena tehnologija",             fakultet:"KTF",             grad:"Split", polje:"Prirodne znanosti" },

  // Medicinski fakultet Split
  { studij:"Medicina",                            fakultet:"Medicinski St",   grad:"Split", polje:"Medicina i zdravstvo" },
  { studij:"Dentalna medicina",                   fakultet:"Medicinski St",   grad:"Split", polje:"Medicina i zdravstvo" },
  { studij:"Farmacija",                           fakultet:"Medicinski St",   grad:"Split", polje:"Medicina i zdravstvo" },

  // Pravni fakultet Split
  { studij:"Pravo",                               fakultet:"Pravni St",       grad:"Split", polje:"Ekonomija i pravo" },

  // FZZ Split
  { studij:"Fizioterapija",                       fakultet:"FZZ Split",       grad:"Split", polje:"Medicina i zdravstvo" },
  { studij:"Radiološka tehnologija",              fakultet:"FZZ Split",       grad:"Split", polje:"Medicina i zdravstvo" },
  { studij:"Medicinsko laboratorijska dijagnostika",fakultet:"FZZ Split",     grad:"Split", polje:"Medicina i zdravstvo" },
  { studij:"Sestrinstvo",                         fakultet:"FZZ Split",       grad:"Split", polje:"Medicina i zdravstvo" },
  { studij:"Primaljstvo",                         fakultet:"FZZ Split",       grad:"Split", polje:"Medicina i zdravstvo" },

  /* ══════════════════════════════════════════════════════════
     OSIJEK
  ══════════════════════════════════════════════════════════ */

  // AUK Osijek
  { studij:"Pjevanje",                            fakultet:"AUK Osijek",      grad:"Osijek", polje:"Umjetnost i mediji" },
  { studij:"Gluma i lutkarstvo",                  fakultet:"AUK Osijek",      grad:"Osijek", polje:"Umjetnost i mediji" },
  { studij:"Dizajn za kazalište, film i TV",      fakultet:"AUK Osijek",      grad:"Osijek", polje:"Umjetnost i mediji" },
  { studij:"Glazbena pedagogija (Osijek)",        fakultet:"AUK Osijek",      grad:"Osijek", polje:"Umjetnost i mediji" },
  { studij:"Kultura, mediji i menadžment",        fakultet:"AUK Osijek",      grad:"Osijek", polje:"Umjetnost i mediji" },
  { studij:"Likovna kultura (Osijek)",            fakultet:"AUK Osijek",      grad:"Osijek", polje:"Umjetnost i mediji" },

  // EFOS
  { studij:"Ekonomija i poslovna ekonomija",      fakultet:"EFOS",            grad:"Osijek", polje:"Ekonomija i pravo" },

  // FAZOS
  { studij:"Poljoprivreda (Hortikultura)",        fakultet:"FAZOS",           grad:"Osijek", polje:"Prirodne znanosti" },
  { studij:"Poljoprivreda (Zootehnika)",          fakultet:"FAZOS",           grad:"Osijek", polje:"Prirodne znanosti" },
  { studij:"Poljoprivreda (Bilinogojstvo)",       fakultet:"FAZOS",           grad:"Osijek", polje:"Prirodne znanosti" },
  { studij:"Poljoprivreda (Agroekonomika)",       fakultet:"FAZOS",           grad:"Osijek", polje:"Ekonomija i pravo" },
  { studij:"Poljoprivreda (Mehanizacija)",        fakultet:"FAZOS",           grad:"Osijek", polje:"Tehnika i IT" },

  // FDMZ Osijek
  { studij:"Sestrinstvo",                         fakultet:"FDMZ Os",         grad:"Osijek", polje:"Medicina i zdravstvo" },

  // FERIT
  { studij:"Elektrotehnika i IT",                 fakultet:"FERIT",           grad:"Osijek", polje:"Tehnika i IT" },
  { studij:"Računarstvo",                         fakultet:"FERIT",           grad:"Osijek", polje:"Tehnika i IT" },

  // FFOS
  { studij:"Psihologija",                         fakultet:"FFOS",            grad:"Osijek", polje:"Društvene i humanističke" },
  { studij:"Njemački jezik i književnost (Os.)",  fakultet:"FFOS",            grad:"Osijek", polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFOS",            grad:"Osijek", polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"FFOS",            grad:"Osijek", polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFOS",            grad:"Osijek", polje:"Društvene i humanističke" },
  { studij:"Informatologija",                     fakultet:"FFOS",            grad:"Osijek", polje:"Tehnika i IT" },
  { studij:"Pedagogija",                          fakultet:"FFOS",            grad:"Osijek", polje:"Društvene i humanističke" },

  // FOOZ Osijek
  { studij:"Logopedija",                          fakultet:"FOOZ Os",         grad:"Osijek", polje:"Medicina i zdravstvo" },
  { studij:"Edukacijska rehabilitacija",          fakultet:"FOOZ Os",         grad:"Osijek", polje:"Medicina i zdravstvo" },
  { studij:"Rani i predškolski odgoj",            fakultet:"FOOZ Os",         grad:"Osijek", polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"FOOZ Os",         grad:"Osijek", polje:"Društvene i humanističke" },

  // GAFOS
  { studij:"Arhitektura i urbanizam",             fakultet:"GAFOS",           grad:"Osijek", polje:"Graditeljstvo i arhitektura" },
  { studij:"Građevinarstvo",                      fakultet:"GAFOS",           grad:"Osijek", polje:"Graditeljstvo i arhitektura" },

  // KBF Đakovo
  { studij:"Filozofsko-teološki studij",          fakultet:"KBF Đakovo",      grad:"Đakovo", polje:"Društvene i humanističke" },

  // KIF Osijek
  { studij:"Kineziologija",                       fakultet:"KIF Os",          grad:"Osijek", polje:"Kineziologija i sport" },

  // Medicinski fakultet Osijek
  { studij:"Medicina",                            fakultet:"Medicinski Os",   grad:"Osijek", polje:"Medicina i zdravstvo" },
  { studij:"Medicinsko laboratorijska dijagnostika",fakultet:"Medicinski Os", grad:"Osijek", polje:"Medicina i zdravstvo" },
  { studij:"Farmacija",                           fakultet:"Medicinski Os",   grad:"Osijek", polje:"Medicina i zdravstvo" },

  // MATHOS
  { studij:"Matematika i računarstvo",            fakultet:"MATHOS",          grad:"Osijek", polje:"Prirodne znanosti" },
  { studij:"Matematika (Os.)",                    fakultet:"MATHOS",          grad:"Osijek", polje:"Prirodne znanosti" },
  { studij:"Kemija (Os.)",                        fakultet:"Odjel za kemiju Os.",grad:"Osijek", polje:"Prirodne znanosti" },
  { studij:"Biologija (Os.)",                     fakultet:"Odjel za biologiju Os.",grad:"Osijek", polje:"Prirodne znanosti"},
  { studij:"Fizika (Os.)",                        fakultet:"Odjel za fiziku Os.",grad:"Osijek", polje:"Prirodne znanosti" },

  // Pravni fakultet Osijek
  { studij:"Pravo",                               fakultet:"Pravni Os",       grad:"Osijek", polje:"Ekonomija i pravo" },

  /* ══════════════════════════════════════════════════════════
     PULA
  ══════════════════════════════════════════════════════════ */
  { studij:"Kultura i turizam",                   fakultet:"FET Pula",        grad:"Pula", polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija",                  fakultet:"FET Pula",        grad:"Pula", polje:"Ekonomija i pravo" },
  { studij:"Primijenjena ekonomija",              fakultet:"FET Pula",        grad:"Pula", polje:"Ekonomija i pravo" },
  { studij:"Informatika",                         fakultet:"FIPU",            grad:"Pula", polje:"Tehnika i IT" },
  { studij:"Jezična i interkulturalna medijacija",fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Talijanski jezik i književnost",      fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Japanski jezik i kultura",            fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Engleski jezik i književnost",        fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Arheologija",                         fakultet:"FFPU",            grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"FOOZU Pu",        grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Rani i predškolski odgoj (talijanski)",fakultet:"FOOZU Pu",       grad:"Pula", polje:"Društvene i humanističke" },
  { studij:"Mehatronika",                         fakultet:"Istarsko veleučilište",grad:"Pula", polje:"Tehnika i IT" },
  { studij:"Sestrinstvo",                         fakultet:"Medicinski Pu",   grad:"Pula", polje:"Medicina i zdravstvo" },
  { studij:"Znanost o moru",                      fakultet:"FPZ Pu",          grad:"Pula", polje:"Prirodne znanosti" },
  { studij:"Glazbena pedagogija (Pula)",          fakultet:"Muzička akademija Pu",grad:"Pula", polje:"Umjetnost i mediji" },
  { studij:"Klavir (Pula)",                       fakultet:"Muzička akademija Pu",grad:"Pula", polje:"Umjetnost i mediji" },
  { studij:"Solo pjevanje (Pula)",                fakultet:"Muzička akademija Pu",grad:"Pula", polje:"Umjetnost i mediji" },

  /* ══════════════════════════════════════════════════════════
     DUBROVNIK
  ══════════════════════════════════════════════════════════ */
  { studij:"Poslovna ekonomija (IT menadžment)",  fakultet:"EFDU",            grad:"Dubrovnik", polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija (Marketing)",      fakultet:"EFDU",            grad:"Dubrovnik", polje:"Ekonomija i pravo" },
  { studij:"Poslovna ekonomija (Turizam)",        fakultet:"EFDU",            grad:"Dubrovnik", polje:"Ekonomija i pravo" },
  { studij:"Primijenjeno računarstvo",            fakultet:"FEPR Du",         grad:"Dubrovnik", polje:"Tehnika i IT" },
  { studij:"Elektrotehnika i pomorstvo",          fakultet:"FEPR Du",         grad:"Dubrovnik", polje:"Tehnika i IT" },
  { studij:"Mediji i kultura društva",            fakultet:"FMOJ Du",         grad:"Dubrovnik", polje:"Društvene i humanističke" },
  { studij:"Povijest Jadrana i Mediterana",       fakultet:"Humanistički Du", grad:"Dubrovnik", polje:"Društvene i humanističke" },
  { studij:"Konzervacija-restauracija",           fakultet:"Odjel za um. Du", grad:"Dubrovnik", polje:"Umjetnost i mediji" },
  { studij:"Nautika",                             fakultet:"Pomorski Du",     grad:"Dubrovnik", polje:"Tehnika i IT" },
  { studij:"Brodostrojarstvo",                    fakultet:"Pomorski Du",     grad:"Dubrovnik", polje:"Tehnika i IT" },

  /* ══════════════════════════════════════════════════════════
     ZADAR
  ══════════════════════════════════════════════════════════ */
  { studij:"Psihologija",                         fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Menadžment",                          fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Ekonomija i pravo" },
  { studij:"Anglistika",                          fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Arheologija",                         fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Primijenjena ekologija u poljoprivredi",fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Prirodne znanosti" },
  { studij:"Podvodne znanosti i tehnologije",     fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Prirodne znanosti" },
  { studij:"Talijanski jezik i književnost",      fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Etnologija i antropologija",          fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Filozofija",                          fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Francuski jezik i književnost",       fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Geografija",                          fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Prirodne znanosti" },
  { studij:"Njemački jezik i književnost",        fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Španjolski jezik i književnost",      fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Informacijske znanosti",              fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Tehnika i IT" },
  { studij:"Rani i predškolski odgoj",            fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij",                   fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Latinski jezik i rimska književnost", fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Grčki jezik i književnost",           fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Hrvatski jezik i književnost",        fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Jezik i komunikacija u višejezičnom društvu",fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Pedagogija",                          fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Povijest",                            fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Povijest umjetnosti",                 fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Kultura i turizam",                   fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Ekonomija i pravo" },
  { studij:"Ruski jezik i književnost",           fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Sociologija",                         fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Društvene i humanističke" },
  { studij:"Sestrinstvo",                         fakultet:"Sveučilište Zadar",grad:"Zadar", polje:"Medicina i zdravstvo" },

  // Zadar — Gospić
  { studij:"Rani i predškolski odgoj",            fakultet:"Sveučilište Zadar",grad:"Gospić", polje:"Društvene i humanističke" },
  { studij:"Učiteljski studij (Gospić)",          fakultet:"Sveučilište Zadar",grad:"Gospić", polje:"Društvene i humanističke" },

  /* ══════════════════════════════════════════════════════════
     ŠIBENIK
  ══════════════════════════════════════════════════════════ */
  { studij:"Energetska učinkovitost i obnovljivi izvori",fakultet:"FER/FSB",  grad:"Šibenik", polje:"Tehnika i IT" },

  /* ══════════════════════════════════════════════════════════
     SLAVONSKI BROD
  ══════════════════════════════════════════════════════════ */
  { studij:"Ekoinženjerstvo i zaštita prirode",   fakultet:"Biotehnički Sb",  grad:"Slavonski Brod", polje:"Prirodne znanosti" },
  { studij:"Ekonomija",                           fakultet:"ODHS Sb",         grad:"Slavonski Brod", polje:"Ekonomija i pravo" },
  { studij:"Učiteljski studij",                   fakultet:"ODHS Sb",         grad:"Slavonski Brod", polje:"Društvene i humanističke" },

  /* ══════════════════════════════════════════════════════════
     POŽEGA
  ══════════════════════════════════════════════════════════ */
  { studij:"Turizam",                             fakultet:"FTR Požega",      grad:"Požega", polje:"Ekonomija i pravo" },
  { studij:"Enogastronomija",                     fakultet:"FTR Požega",      grad:"Požega", polje:"Ekonomija i pravo" },
  { studij:"Elektroničko poslovanje",             fakultet:"FTR Požega",      grad:"Požega", polje:"Tehnika i IT" },
  { studij:"Računovodstvo",                       fakultet:"FTR Požega",      grad:"Požega", polje:"Ekonomija i pravo" },

  /* ══════════════════════════════════════════════════════════
     ČAKOVEC
  ══════════════════════════════════════════════════════════ */
  { studij:"Menadžment turizma i sporta",         fakultet:"MeV Čakovec",     grad:"Čakovec", polje:"Ekonomija i pravo" },
  { studij:"Održivi razvoj",                      fakultet:"MeV Čakovec",     grad:"Čakovec", polje:"Prirodne znanosti" },

  /* ══════════════════════════════════════════════════════════
     SISAK
  ══════════════════════════════════════════════════════════ */
  { studij:"Metalurgija",                         fakultet:"Metalurški",      grad:"Sisak", polje:"Tehnika i IT" },
  { studij:"Sigurnost i zdravlje na radu",        fakultet:"Metalurški",      grad:"Sisak", polje:"Tehnika i IT" },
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
  // Bez praga (nije u planu ili se još učitava) nema ni razlike.
  const usporedivo = izracun.status === 'ok' && Number.isFinite(studij.prag);
  return {
    ...studij, studijKey: k, izracun,
    mojiBodovi: izracun.bodovi,
    diff: usporedivo ? naDesetinku(izracun.bodovi - studij.prag) : null,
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
  if (c === 'unknown') return 'Bez usporedbe';
  return 'Premalo bodova';
}

/** Studiji s potvrđenom formulom, abecedno. */
export const POTVRDENI_STUDIJI = STUDIJI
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
