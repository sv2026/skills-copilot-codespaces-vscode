import type { VisualWalkthrough } from '../resourceData'

type VisualWalkthroughProps = {
  walkthrough: VisualWalkthrough
  lang?: 'en' | 'es'
}

const TEXT = {
  en: {
    label: 'walkthrough',
    ready: 'Have these ready before you start',
    step: 'Step',
    noPicture: 'We do not have a picture for this step yet.',
    open: 'Open this page ↗',
    taken: (date: string) => `Pictures taken ${date}. The website may have changed.`,
  },
  es: {
    label: 'guía con imágenes',
    ready: 'Ten esto listo antes de empezar',
    step: 'Paso',
    noPicture: 'Todavía no tenemos una imagen para este paso.',
    open: 'Abrir esta página ↗',
    taken: (date: string) => `Imágenes tomadas el ${date}. Es posible que el sitio web haya cambiado.`,
  },
}

export function VisualWalkthrough({ walkthrough, lang = 'en' }: VisualWalkthroughProps) {
  const text = TEXT[lang]
  return (
    <section className="walkthrough" aria-label={`${walkthrough.title} ${text.label}`}>
      <h5>{walkthrough.title}</h5>
      {walkthrough.beforeYouStart && (
        <div className="walkthrough-prep">
          <h6>{text.ready}</h6>
          <ul>
            {walkthrough.beforeYouStart.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      <ol className="walkthrough-step-list">
        {walkthrough.steps.map((step, index) => (
          <li key={step.id} className="walkthrough-step">
            <h6>
              {text.step} {index + 1}: {step.heading}
            </h6>
            <figure className="walkthrough-figure">
              {step.screenshotUrl ? (
                <img src={step.screenshotUrl} alt={step.screenshotAlt} loading="lazy" />
              ) : (
                <figcaption>
                  {step.screenshotAlt || text.noPicture}
                </figcaption>
              )}
            </figure>
            <p>{step.instruction}</p>
            {step.sourceUrl && (
              <p>
                <a href={step.sourceUrl} target="_blank" rel="noreferrer">
                  {text.open}
                </a>
              </p>
            )}
          </li>
        ))}
      </ol>
      {walkthrough.lastCapturedAt && (
        <p className="walkthrough-note">
          {text.taken(walkthrough.lastCapturedAt)}
        </p>
      )}
    </section>
  )
}
