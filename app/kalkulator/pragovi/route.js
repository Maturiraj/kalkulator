import { NextResponse } from 'next/server'
import { getUserTier } from '@/lib/billing/subscriptions'
import { tierAtLeast } from '@/lib/billing/getEffectiveTier'
import { kljucPosiljatelja } from '@/lib/prijemni/guestPushInput'
import { checkRateLimitByKey } from '@/lib/rate-limit'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { FORMULE } from '../bodovanje'
import { PRAGOVI_2025 } from '../pragovi2025'

// Pragovi na koje korisnik ima pravo: { svi, odabrani, pragovi: { [studij]: prag } }
//   uz plan     svi studiji
//   bez plana   jedan odabrani studij, zapisan uz račun
//   gost        studij iz zahtjeva; izbor pamti samo preglednik
const RAZMAK_MS = 1_000

const odgovor = (tijelo, status = 200, headers = {}) =>
  NextResponse.json(tijelo, { status, headers: { 'Cache-Control': 'private, no-store', ...headers } })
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
  return user && { id: user.id, imaPlan: tierAtLeast(await getUserTier(user.id), 'starter') }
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

/**
 * Odabire besplatni studij: { studij, racun }. Uz račun vrijedi prvi izbor, i kad zahtjev traži drugi.
 * racun kaže što je stranica prikazala korisniku; trajni izbor ne nastaje iz prikaza za gosta.
 */
export async function POST(request) {
  const { studij, racun } = (await request.json().catch(() => null)) ?? {}
  if (typeof racun !== 'boolean' || typeof studij !== 'string' || !Object.hasOwn(FORMULE, studij)) {
    return odgovor({ error: 'Odaberi studij s popisa.' }, 400)
  }
  try {
    const u = await korisnik()
    if (!!u !== racun) return odgovor({ error: 'Tvoja se prijava promijenila. Osvježi stranicu.' }, 409)
    if (!u) {
      const { limited, retryAfterSec } = await checkRateLimitByKey(kljucPosiljatelja(request.headers), 'kalkulator-pragovi', RAZMAK_MS)
      return limited
        ? odgovor({ error: 'Previše zahtjeva. Pokušaj ponovno za nekoliko sekundi.' }, 429, { 'Retry-After': String(Math.max(1, retryAfterSec)) })
        : zaStudij(studij)
    }
    if (u.imaPlan) return odgovor({ svi: true, odabrani: null, pragovi: PRAGOVI_2025 })
    const { data, error } = await createAdminClient().rpc('claim_free_study', { p_user_id: u.id, p_studij_key: studij })
    if (error || typeof data !== 'string') return nedostupno(error ?? new Error('claim_free_study: neočekivan odgovor'))
    return zaStudij(data)
  } catch (error) { return nedostupno(error) }
}
