import type { Lang } from './i18n'

// Spanish versions of pages we link to. Only add a page here after checking
// that it loads and is in Spanish.
const ES_URLS: Record<string, string> = {
  'https://www.washingtonconnection.org/': 'https://www.washingtonconnection.org/home/home.go?locale=es_es',
  'https://doh.wa.gov/licenses-permits-and-certificates/vital-records/ordering-vital-record/birth-record':
    'https://doh.wa.gov/es/licenses-permits-and-certificates/vital-records/ordering-vital-record/solicitud-de-un-acta-de-nacimiento',
  'https://www.ssa.gov/number-card/replace-card': 'https://www.ssa.gov/es/numero-y-tarjeta/replace-card',
}

// Pages we checked and found no Spanish version for.
const ENGLISH_ONLY = new Set([
  'https://dol.wa.gov/id-cards',
  'https://dol.wa.gov/id-cards/get-id-card',
  'https://dol.wa.gov/id-cards/id-help-unhoused',
  'https://dol.wa.gov/id-cards/renew-id-card',
  'https://dol.wa.gov/id-cards/replace-id-card',
  'https://secure.ssa.gov/ossnap/public/',
  'https://www.nwirp.org/',
  'https://www.nwirp.org/resources/VAWA/',
  'https://www.immigrationlawhelp.org/search?state=WA',
])

export const linkFor = (lang: Lang, url: string): { href: string; englishOnly: boolean } =>
  lang === 'es'
    ? { href: ES_URLS[url] ?? url, englishOnly: ENGLISH_ONLY.has(url) }
    : { href: url, englishOnly: false }
