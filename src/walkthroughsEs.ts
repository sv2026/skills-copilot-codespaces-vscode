import type { VisualWalkthrough, WalkthroughStep } from './resourceData'
import { translate } from './i18n'
import { BIRTH_RECORD_WALKTHROUGH, SSA_CARD_WALKTHROUGH, WA_CONNECTION_WALKTHROUGH } from './walkthroughs'

const capturedAt = '2026-12-07'
const es = (text: string) => translate('es', text)

// Spanish pictures were captured with a script and have not been checked by a person yet.
const spanishStep = (
  id: string,
  heading: string,
  instruction: string,
  alt: string,
  screenshotUrl: string,
  sourceUrl: string,
): WalkthroughStep => ({
  id,
  heading,
  instruction,
  screenshotAlt: alt,
  screenshotUrl,
  sourceUrl,
  screenshotEvidence: { capturedAt, sourceUrl, viewport: { width: 1280, height: 900 }, reviewedByHuman: false },
  verificationStatus: 'needs review',
  annotations: [],
})

// Steps with no Spanish picture keep the English picture and say so.
const englishStep = (step: WalkthroughStep): WalkthroughStep => ({
  ...step,
  heading: es(step.heading),
  instruction: `${es(step.instruction)} Esta página está en inglés.`,
})

const base = (walkthrough: VisualWalkthrough, steps: WalkthroughStep[]): VisualWalkthrough => ({
  ...walkthrough,
  title: es(walkthrough.title),
  beforeYouStart: walkthrough.beforeYouStart?.map(es),
  lastCapturedAt: capturedAt,
  steps,
})

const WA_CONNECTION_ES = base(WA_CONNECTION_WALKTHROUGH, [
  spanishStep(
    'wa-connection-intro-es',
    es('Read what to get ready'),
    'Esta página dice qué información puede pedir la solicitud. Léela y luego haz clic en Siguiente.',
    'Página de introducción de Washington Connection en español, con la lista de información y el botón Siguiente.',
    '/es-wc-intro.webp',
    'https://www.washingtonconnection.org/eapplication/home.go?action=Introduction&source=&locale=es_es',
  ),
  spanishStep(
    'wa-connection-needs-es',
    es('Pick Basic Food'),
    'En Asistencia de Alimento, marca Alimentos Básicos (Basic Food) si necesitas ayuda con comida. Luego haz clic en Siguiente.',
    'Página Sus Necesidades de Washington Connection con Alimentos Básicos marcado.',
    '/es-wc-needs.webp',
    'https://www.washingtonconnection.org/home/home.go?locale=es_es',
  ),
])

const DOH_URL =
  'https://doh.wa.gov/es/licenses-permits-and-certificates/vital-records/ordering-vital-record/solicitud-de-un-acta-de-nacimiento'

const BIRTH_RECORD_ES = base(BIRTH_RECORD_WALKTHROUGH, [
  spanishStep(
    'doh-birth-es',
    es('Read who can order'),
    'Abre la página del Departamento de Salud. Revisa el costo, quién puede pedirla y qué tienes que dar. Los pedidos en línea se hacen con VitalChek.',
    'Página del Departamento de Salud de Washington sobre actas de nacimiento, en español.',
    '/es-doh-birth.webp',
    DOH_URL,
  ),
  ...BIRTH_RECORD_WALKTHROUGH.steps.slice(1).map(englishStep),
])

const SSA_CARD_ES = base(SSA_CARD_WALKTHROUGH, [
  spanishStep(
    'ssa-card-es',
    'Lee cómo pedir la tarjeta',
    'Esta página está en español. Dice que la solicitud por internet solo está en inglés. Si necesitas español, llama al 1-800-772-1213 y oprime el 7.',
    'Página de la SSA para reemplazar la tarjeta del Seguro Social, en español.',
    '/es-ssa-card.webp',
    'https://www.ssa.gov/es/numero-y-tarjeta/replace-card',
  ),
  ...SSA_CARD_WALKTHROUGH.steps.map(englishStep),
])

const BY_ID: Record<string, VisualWalkthrough> = {
  [WA_CONNECTION_WALKTHROUGH.id]: WA_CONNECTION_ES,
  [BIRTH_RECORD_WALKTHROUGH.id]: BIRTH_RECORD_ES,
  [SSA_CARD_WALKTHROUGH.id]: SSA_CARD_ES,
}

export const walkthroughForLang = (walkthrough: VisualWalkthrough, lang: 'en' | 'es'): VisualWalkthrough =>
  lang === 'es' ? (BY_ID[walkthrough.id] ?? walkthrough) : walkthrough
