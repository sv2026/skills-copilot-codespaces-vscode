import type { Lang } from './i18n'

// Spanish versions of pages we link to. Only add a page here after checking
// that it loads and is in Spanish.
const ES_URLS: Record<string, string> = {
  'https://www.washingtonconnection.org/': 'https://www.washingtonconnection.org/home/home.go?locale=es_es',
  'https://doh.wa.gov/licenses-permits-and-certificates/vital-records/ordering-vital-record/birth-record':
    'https://doh.wa.gov/es/licenses-permits-and-certificates/vital-records/ordering-vital-record/solicitud-de-un-acta-de-nacimiento',
  'https://www.ssa.gov/number-card/replace-card': 'https://www.ssa.gov/es/numero-y-tarjeta/replace-card',
  'https://www.safesj.org/about-us': 'https://www.safesj.org/espanol',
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
  'https://agr.wa.gov/services/food-access/access-food-near-you',
  'https://dcyf.wa.gov/services/housing-basic-needs/basic-needs-community-resource-directory',
  'https://doh.wa.gov/licenses-permits-and-certificates/vital-records/vital-records-no-fee-specific-circumstances',
  'https://www.voaww.org/connect',
  'https://www.piercecountywa.gov/4809/Find-Housing-Help',
  'https://lewiscountywa.gov/departments/public-health/social-services/homeless-and-housing-program/',
  'https://olycap.org/housing-services',
  'https://serenityhouseclallam.org/coordinated-entry/',
])

export const linkFor = (lang: Lang, url: string): { href: string; englishOnly: boolean } =>
  lang === 'es'
    ? { href: ES_URLS[url] ?? url, englishOnly: ENGLISH_ONLY.has(url) }
    : { href: url, englishOnly: false }
