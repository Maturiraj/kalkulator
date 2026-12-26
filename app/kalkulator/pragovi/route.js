import { NextResponse } from 'next/server'
import { loadUserTier } from '@/lib/billing/subscriptions'
import { TierUnavailableError } from '@/lib/billing/tierUnavailable'
import { tierAtLeast } from '@/lib/billing/getEffectiveTier'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { FORMULE } from '../bodovanje'
import { PRAGOVI_2025 } from '../pragovi2025'

// Pragovi na koje korisnik ima pravo: { svi, odabrani, pragovi: { [studij]: prag } }
//   uz plan     svi studiji
//   bez plana   jedan odabrani studij, trajno zapisan uz račun
//   bez računa  nijedan
const odgovor = (tijelo, status = 200) =>
  NextResponse.json(tijelo, { status, headers: { 'Cache-Control': 'private, no-store' } })
const zaStudij = (kljuc) => odgovor({
  svi: false, odabrani: kljuc ?? null,
  pragovi: kljuc && Object.hasOwn(PRAGOVI_2025, kljuc) ? { [kljuc]: PRAGOVI_2025[kljuc] } : {},
})
const nedostupno = (error) => {
  console.error('[kalkulator/pragovi]', error?.message)
  return odgovor({ error: 'Pragovi se trenutačno ne mogu učitati. Pokušaj ponovno.' }, 503)
}

async function korisnik() {
  const { data, error } = await (await createClient()).auth.getUser()
  // Bez prijave Supabase vraća 4xx. Kvar provjere nije isto što i gost.
  if (error && error.name !== 'AuthSessionMissingError' && !(error.status >= 400 && error.status < 500 && error.status !== 429)) throw error
  const user = data?.user
  if (!user) return null
  const tier = await loadUserTier(user.id).catch((e) => {
    // Potvrđeni plan je dovoljan. Nepoznat plan nije besplatan, jer bi potrošio trajni izbor.
    if (e instanceof TierUnavailableError && tierAtLeast(e.knownTier, 'starter')) return e.knownTier
    throw e
  })
  return { id: user.id, imaPlan: tierAtLeast(tier, 'starter') }
}

export async function GET() {
  try {
    const u = await korisnik()
    if (!u) return zaStudij(null)
    if (u.imaPlan) return odgovor({ svi: true, odabrani: null, pragovi: PRAGOVI_2025 })
    const { data, error } = await createAdminClient()
      .from('free_study_choice').select('studij_key').eq('user_id', u.id).maybeSingle()
    if (error) return nedostupno(error)
    return zaStudij(data?.studij_key)
  } catch (error) { return nedostupno(error) }
}

/** Odabire besplatni studij. Vrijedi prvi izbor, i kad zahtjev traži drugi. */
export async function POST(request) {
  const studij = (await request.json().catch(() => null))?.studij
  // Bez potvrđene formule nema razlike do praga, pa takav studij ne smije potrošiti izbor.
  if (typeof studij !== 'string' || !Object.hasOwn(FORMULE, studij) || !Object.hasOwn(PRAGOVI_2025, studij)) {
    return odgovor({ error: 'Za ovaj studij nemamo potvrđen izračun. Tvoj besplatni izbor nije potrošen.' }, 400)
  }
  try {
    const u = await korisnik()
    if (!u) return odgovor({ error: 'Za prag se prijavi ili besplatno registriraj.' }, 401)
    if (u.imaPlan) return odgovor({ svi: true, odabrani: null, pragovi: PRAGOVI_2025 })
    const { data, error } = await createAdminClient().rpc('claim_free_study', { p_user_id: u.id, p_studij_key: studij })
    if (error || typeof data !== 'string') return nedostupno(error ?? new Error('claim_free_study: neočekivan odgovor'))
    return zaStudij(data)
  } catch (error) { return nedostupno(error) }
}
