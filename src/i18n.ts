import { ES_PLAN, ES_PATTERNS } from './i18nPlan'

export type Lang = 'en' | 'es'

export const LANGUAGES: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
]

// The app's logic works in English. Spanish is looked up by the English text,
// and anything not listed here is shown in English.
const ES: Record<string, string> = {
  // Questions
  'What do you need help with?': '¿Con qué necesitas ayuda?',
  'Pick all that apply.': 'Elige todo lo que sea cierto para ti.',
  'What do your children need help with?': '¿Con qué necesitan ayuda tus hijos?',
  'Which county are you in?': '¿En qué condado estás?',
  'This site covers Western Washington.': 'Este sitio cubre el oeste del estado de Washington.',
  'When do you need a safe place to stay?': '¿Cuándo necesitas un lugar seguro para quedarte?',
  'Do you get any of these, or have you applied?': '¿Recibes alguna de estas ayudas, o ya la pediste?',
  'What did you apply for?': '¿Qué pediste?',
  'Which of these do you have, or can you get safely?': '¿Cuáles de estos tienes, o puedes conseguir de forma segura?',
  'What do your children need for school?': '¿Qué necesitan tus hijos para la escuela?',
  'What immigration help do you need?': '¿Qué ayuda de inmigración necesitas?',

  // Answers
  'A safe place to stay': 'Un lugar seguro para quedarme',
  'Food': 'Comida',
  'Money for basic needs': 'Dinero para lo básico',
  'Replacing ID or other papers': 'Reemplazar mi identificación u otros papeles',
  'Help for my children': 'Ayuda para mis hijos',
  'Immigration papers or legal help': 'Papeles de inmigración o ayuda legal',
  'School': 'La escuela',
  'Their papers (birth certificate, Social Security card)': 'Sus papeles (acta de nacimiento, tarjeta de Seguro Social)',
  'Tonight': 'Esta noche',
  'In the next few days': 'En los próximos días',
  'In a few weeks': 'En unas semanas',
  'Not now. I have a place for now': 'Ahora no. Por ahora tengo dónde quedarme',
  'I get food help (Basic Food/EBT)': 'Recibo ayuda con comida (Basic Food/EBT)',
  'I get cash help': 'Recibo ayuda en dinero',
  'I applied and I am waiting': 'Ya la pedí y estoy esperando',
  'None of these': 'Ninguna de estas',
  'Food help': 'Ayuda con comida',
  'Cash help': 'Ayuda en dinero',
  'Both food and cash help': 'Ayuda con comida y en dinero',
  'My photo ID': 'Mi identificación con foto',
  'My birth certificate': 'Mi acta de nacimiento',
  'My Social Security card': 'Mi tarjeta de Seguro Social',
  "My children's birth certificates": 'Las actas de nacimiento de mis hijos',
  "My children's Social Security cards": 'Las tarjetas de Seguro Social de mis hijos',
  "My children's school records": 'Los registros escolares de mis hijos',
  'My immigration papers': 'Mis papeles de inmigración',
  'Stay in the same school': 'Seguir en la misma escuela',
  'Rides to school': 'Transporte a la escuela',
  'Free school meals': 'Comidas gratis en la escuela',
  'Enroll in a new school': 'Inscribirlos en una escuela nueva',
  'Move school records': 'Pasar sus registros escolares',
  'Learn about my choices': 'Conocer mis opciones',
  'Help with forms': 'Ayuda con formularios',
  'Replace or find my immigration papers': 'Reemplazar o encontrar mis papeles de inmigración',
  'I am worried about applying for help': 'Me preocupa pedir ayuda',

  // Counties
  'King County': 'Condado de King',
  'Pierce County': 'Condado de Pierce',
  'Snohomish County': 'Condado de Snohomish',
  'Kitsap County': 'Condado de Kitsap',
  'Thurston County': 'Condado de Thurston',
  'Whatcom County': 'Condado de Whatcom',
  'Skagit County': 'Condado de Skagit',
  'Island County': 'Condado de Island',
  'San Juan County': 'Condado de San Juan',
  'Clark County': 'Condado de Clark',
  'Cowlitz County': 'Condado de Cowlitz',
  'Lewis County': 'Condado de Lewis',
  'Mason County': 'Condado de Mason',
  'Jefferson County': 'Condado de Jefferson',
  'Clallam County': 'Condado de Clallam',
  'Pacific County': 'Condado de Pacific',
  'Grays Harbor County': 'Condado de Grays Harbor',
  'Wahkiakum County': 'Condado de Wahkiakum',
  'Other / not listed': 'Otro / no está en la lista',

  // Plan notes
  'County contacts were checked on 2026-11-09. Ask if they are open and have room.':
    'Revisamos los contactos de los condados el 9 de noviembre de 2026. Pregunta si están abiertos y si tienen lugar.',
  'We did not check shelter wait times, who can stay, or what papers you need.':
    'No revisamos cuánto hay que esperar para un refugio, quién puede quedarse ni qué papeles piden.',
}

const lookup = (text: string): string | undefined => {
  const exact = ES[text] ?? ES_PLAN[text]
  if (exact) return exact
  for (const [pattern, build] of ES_PATTERNS) {
    const match = text.match(pattern)
    if (match) return build(match, (part) => lookup(part) ?? part)
  }
  return undefined
}

// Steps are joined from several sentences, so fall back to translating each sentence.
const translateEs = (text: string): string => {
  const whole = lookup(text)
  if (whole) return whole
  const parts = text.split(/(?<=[.?!])\s+/)
  if (parts.length < 2) return text
  const out: string[] = []
  for (const part of parts) {
    const hit = lookup(part)
    if (!hit) return text
    out.push(hit)
  }
  return out.join(' ')
}

export const translate = (lang: Lang, text: string): string =>
  lang === 'es' ? translateEs(text) : text


const en = {
  menu: 'Menu',
  mainNav: 'Main',
  language: 'Language',
  tabs: { help: 'Find help', charm: 'Alongside Charm', learn: 'Know the signs' },
  title: 'Washington Support Steps',
  tagline: 'Find help with housing, food, papers, school, and immigration in Western Washington.',
  leave: 'Leave this page now',
  privacy: 'Privacy and safety',
  privacy1: 'The leave button does not erase your history. A private window can help.',
  privacy2: 'We do not save your answers or track you.',
  emergencyTitle: 'Need help right now?',
  inDanger: 'In danger:',
  inDangerRest: 'call',
  foodHousing: 'Food, housing, or other help:',
  callOrText: 'call or text',
  crisis: 'Feeling hopeless or in crisis:',
  unsafe: 'Unsafe at home:',
  question: (n: number, total: number) => `Question ${n} of ${total}`,
  back: '← Back',
  next: 'Next →',
  seePlan: 'See my plan',
  yourPlan: 'Your plan',
  safeContact: 'Only contact people in a way that is safe for you.',
  noSteps: 'We could not find steps for your answers. Go back and pick at least one topic. You can also call or text',
  noStepsEnd: 'and ask where to start.',
  part: (n: number, total: number) => `Part ${n} of ${total}`,
  categories: { immediate: 'RIGHT NOW', next: 'NEXT', later: 'LATER' } as Record<string, string>,
  why: 'Why this matters:',
  step: (n: number, total: number) => `Step ${n} of ${total}`,
  cost: 'Cost:',
  call: 'Call',
  pictures: 'See pictures of each step',
  steps: 'Steps',
  nextStep: 'Next step →',
  goodToKnow: 'Good to know',
  docBoxes: {
    required: 'Have these ready',
    helpful: 'Nice to have',
    alternativesToConfirm: 'Ask about these',
    unverified: 'Please remember',
  } as Record<string, string>,
  nextLabel: 'Next:',
  goal: 'Goal:',
  prevPart: '← Previous part',
  nextPart: 'Next part →',
  allParts: 'See all parts of my plan',
  englishPage: '(page is in English)',
  myAnswers: 'See my answers',
  noAnswer: 'No answer',
  stillChecking: 'Things we are still checking',
  changeAnswers: 'Change my answers',
  startOver: 'Start over',
  disclaimer: 'Details can change. Check before you share information or pay.',
  report: 'Tell us if something is wrong',
  planEnglishNote: '',
}

const es: typeof en = {
  menu: 'Menú',
  mainNav: 'Principal',
  language: 'Idioma',
  tabs: { help: 'Buscar ayuda', charm: 'Alongside Charm', learn: 'Conoce las señales' },
  title: 'Pasos de apoyo en Washington',
  tagline: 'Encuentra ayuda con vivienda, comida, papeles, escuela e inmigración en el oeste de Washington.',
  leave: 'Salir de esta página ya',
  privacy: 'Privacidad y seguridad',
  privacy1: 'El botón de salir no borra tu historial. Una ventana privada puede ayudar.',
  privacy2: 'No guardamos tus respuestas ni te rastreamos.',
  emergencyTitle: '¿Necesitas ayuda ahora mismo?',
  inDanger: 'Estás en peligro:',
  inDangerRest: 'llama al',
  foodHousing: 'Comida, vivienda u otra ayuda:',
  callOrText: 'llama o manda un mensaje al',
  crisis: 'Te sientes sin esperanza o en crisis:',
  unsafe: 'No estás a salvo en casa:',
  question: (n, total) => `Pregunta ${n} de ${total}`,
  back: '← Atrás',
  next: 'Siguiente →',
  seePlan: 'Ver mi plan',
  yourPlan: 'Tu plan',
  safeContact: 'Contacta a las personas solo de una forma que sea segura para ti.',
  noSteps: 'No encontramos pasos para tus respuestas. Regresa y elige al menos un tema. También puedes llamar o mandar un mensaje al',
  noStepsEnd: 'y preguntar por dónde empezar.',
  part: (n, total) => `Parte ${n} de ${total}`,
  categories: { immediate: 'AHORA MISMO', next: 'DESPUÉS', later: 'MÁS ADELANTE' },
  why: 'Por qué importa:',
  step: (n, total) => `Paso ${n} de ${total}`,
  cost: 'Costo:',
  call: 'Llamar al',
  pictures: 'Ver imágenes de cada paso',
  steps: 'Pasos',
  nextStep: 'Siguiente paso →',
  goodToKnow: 'Es bueno saber',
  docBoxes: {
    required: 'Ten esto listo',
    helpful: 'Sería bueno tener',
    alternativesToConfirm: 'Pregunta por esto',
    unverified: 'Recuerda',
  },
  nextLabel: 'Después:',
  goal: 'Meta:',
  prevPart: '← Parte anterior',
  nextPart: 'Siguiente parte →',
  allParts: 'Ver todas las partes de mi plan',
  englishPage: '(página en inglés)',
  myAnswers: 'Ver mis respuestas',
  noAnswer: 'Sin respuesta',
  stillChecking: 'Cosas que todavía estamos revisando',
  changeAnswers: 'Cambiar mis respuestas',
  startOver: 'Empezar de nuevo',
  disclaimer: 'Los detalles pueden cambiar. Revisa antes de compartir información o pagar.',
  report: 'Avísanos si algo está mal',
  planEnglishNote:
    'Algunas imágenes y sitios del gobierno están en inglés. Cada guía con imágenes dice cuáles.',
}

export const UI: Record<Lang, typeof en> = { en, es }
