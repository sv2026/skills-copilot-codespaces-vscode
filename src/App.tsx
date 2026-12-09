import { useEffect, useMemo, useRef, useState } from 'react'
import '@fontsource-variable/montserrat'
import '@fontsource-variable/playfair-display'
import './App.css'
import { REVIEW_NEEDED_ITEMS, type ActionCard } from './resourceData'
import { walkthroughForLang } from './walkthroughsEs'
import { VisualWalkthrough } from './components/VisualWalkthrough'
import {
  buildVisibleQuestions,
  getCardsForAnswers,
  type AnswerMap,
} from './recommendationLogic'
import { OPT } from './options'
import { CharmPage } from './components/CharmPage'
import { LearnPage } from './components/LearnPage'
import { LANGUAGES, UI, translate, type Lang } from './i18n'
import { linkFor } from './i18nLinks'

type Tab = 'help' | 'charm' | 'learn'
const TAB_IDS: Tab[] = ['help', 'charm', 'learn']

const DOCUMENT_BOXES = [
  { key: 'required', className: 'required' },
  { key: 'helpful', className: 'helpful' },
  { key: 'alternativesToConfirm', className: 'confirm' },
  { key: 'unverified', className: 'caution' },
] as const

const initialLang = (): Lang => {
  try {
    return localStorage.getItem('lang') === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [showResults, setShowResults] = useState(false)
  const [tab, setTab] = useState<Tab>('help')
  const [lang, setLang] = useState<Lang>(initialLang)
  const ui = UI[lang]
  const t = (text: string) => translate(lang, text)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showSafetyDetails, setShowSafetyDetails] = useState(false)
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [stepPosition, setStepPosition] = useState({ cardId: '', index: 0 })

  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* storage may be blocked */ }
  }, [lang])

  // Keep each screen in the browser history so the Back button returns to it.
  const navKey = JSON.stringify({ tab, currentQuestionIndex, showResults, currentSlideIndex, stepPosition })
  useEffect(() => {
    const nav = { tab, currentQuestionIndex, showResults, currentSlideIndex, stepPosition }
    const saved = window.history.state as { nav?: typeof nav } | null
    if (!saved?.nav) {
      window.history.replaceState({ nav, answers }, '')
    } else if (JSON.stringify(saved.nav) !== navKey) {
      window.history.pushState({ nav, answers }, '')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navKey])
  useEffect(() => {
    const saved = window.history.state as { nav?: unknown } | null
    if (saved?.nav) window.history.replaceState({ ...saved, answers }, '')
  }, [answers])
  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      const saved = event.state as { nav?: { tab?: Tab; currentQuestionIndex: number; showResults: boolean; currentSlideIndex: number; stepPosition: { cardId: string; index: number } }; answers?: AnswerMap } | null
      if (!saved?.nav) return
      setAnswers(saved.answers ?? {})
      setTab(saved.nav.tab ?? 'help')
      setMenuOpen(false)
      setCurrentQuestionIndex(saved.nav.currentQuestionIndex)
      setShowResults(saved.nav.showResults)
      setCurrentSlideIndex(saved.nav.currentSlideIndex)
      setStepPosition(saved.nav.stepPosition)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const visibleQuestions = useMemo(() => buildVisibleQuestions(answers), [answers])
  const safeQuestionIndex = Math.min(currentQuestionIndex, Math.max(visibleQuestions.length - 1, 0))
  const question = visibleQuestions[safeQuestionIndex]
  const selectedOptions = (answers[question?.id] ?? []).filter((option) => question?.options?.includes(option))

  // Answers to questions that are no longer shown must not influence the plan.
  const activeAnswers = useMemo(() => {
    return Object.fromEntries(
      visibleQuestions.map((item) => [
        item.id,
        (answers[item.id] ?? []).filter((option) => item.options?.includes(option)),
      ]),
    ) as AnswerMap
  }, [answers, visibleQuestions])

  const planCards = useMemo(() => getCardsForAnswers(activeAnswers), [activeAnswers])
  const safeSlideIndex = Math.min(currentSlideIndex, Math.max(planCards.length - 1, 0))
  const activeCard: ActionCard | undefined = planCards[safeSlideIndex]
  const stepIndex = activeCard && stepPosition.cardId === activeCard.id
    ? Math.min(stepPosition.index, activeCard.steps.length - 1) : 0
  const stepResources = activeCard
    ? activeCard.resources.filter((_, i) =>
        Math.min(activeCard.resourceSteps?.[i] ?? 0, activeCard.steps.length - 1) === stepIndex)
    : []
  const onLastStep = !activeCard || stepIndex >= activeCard.steps.length - 1
  const goToStep = (index: number) => activeCard && setStepPosition({ cardId: activeCard.id, index })

  useEffect(() => {
    headingRef.current?.focus()
  }, [safeQuestionIndex, safeSlideIndex, showResults])

  const onToggleOption = (option: string) => {
    setAnswers((previous) => {
      const previousForQuestion = (previous[question.id] ?? []).filter((item) => question.options?.includes(item))

      if (!question.multiSelect) {
        return { ...previous, [question.id]: [option] }
      }

      const exclusive = question.id === 'docs' ? OPT.docs.none
        : question.id === 'benefits' ? OPT.benefits.none : undefined
      if (option === exclusive) {
        return { ...previous, [question.id]: previousForQuestion.includes(option) ? [] : [option] }
      }

      if (previousForQuestion.includes(option)) {
        return {
          ...previous,
          [question.id]: previousForQuestion.filter((item) => item !== option),
        }
      }

      return { ...previous, [question.id]: [...previousForQuestion.filter((item) => item !== exclusive), option] }
    })
  }

  const onContinue = () => {
    if (!question) {
      setShowResults(true)
      return
    }

    if (safeQuestionIndex < visibleQuestions.length - 1) {
      setCurrentQuestionIndex(safeQuestionIndex + 1)
      return
    }

    setShowResults(true)
  }

  const onBack = () => {
    if (showResults) {
      setShowResults(false)
      return
    }

    setCurrentQuestionIndex(Math.max(safeQuestionIndex - 1, 0))
  }

  const onStartOver = () => {
    setAnswers({})
    setCurrentQuestionIndex(0)
    setShowResults(false)
    setCurrentSlideIndex(0)
    setShowSafetyDetails(false)
  }

  const canContinue = selectedOptions.length > 0
  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand-row">
          <p className="brand">Alongside</p>
          <label className="lang-picker">
            <span className="visually-hidden">{ui.language}</span>
            <select value={lang} onChange={(event) => setLang(event.target.value as Lang)} aria-label={ui.language}>
              {LANGUAGES.map((item) => (
                <option key={item.id} value={item.id} lang={item.id}>{item.label}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span aria-hidden="true">☰</span> {ui.menu}
          </button>
        </div>
        {menuOpen && (
          <nav id="site-menu" className="site-menu" aria-label={ui.mainNav}>
            <ul>
              {TAB_IDS.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-current={tab === id ? 'page' : undefined}
                    onClick={() => { setTab(id); setMenuOpen(false) }}
                  >
                    {ui.tabs[id]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {tab === 'help' && (
          <>
            <h1>{ui.title}</h1>
            <p>{ui.tagline}</p>
          </>
        )}
        <div className="safety-actions">
          <button
            type="button"
            className="leave-button"
            onClick={() => window.location.replace('https://www.weather.gov/')}
          >
            {ui.leave}
          </button>
          <button
            type="button"
            className="link-button"
            onClick={() => setShowSafetyDetails((value) => !value)}
          >
            {ui.privacy}
          </button>
        </div>
        {showSafetyDetails && (
          <div className="notice" role="note">
            <p>{ui.privacy1}</p>
            <p>{ui.privacy2}</p>
          </div>
        )}
      </header>

      <aside className="emergency-box" aria-labelledby="emergency-title">
        <h2 id="emergency-title">{ui.emergencyTitle}</h2>
        <ul>
          <li><strong>{ui.inDanger}</strong> {ui.inDangerRest} <a href="tel:911">911</a></li>
          <li><strong>{ui.foodHousing}</strong> {ui.callOrText} <a href="tel:211">211</a> (<a href="https://wa211.org/" target="_blank" rel="noreferrer">wa211.org</a>)</li>
          <li><strong>{ui.crisis}</strong> {ui.callOrText} <a href="tel:988">988</a></li>
          <li><strong>{ui.unsafe}</strong> {ui.inDangerRest} <a href="tel:18007997233">1-800-799-7233</a> (<a href="https://www.thehotline.org/" target="_blank" rel="noreferrer">thehotline.org</a>)</li>
        </ul>
      </aside>

      {tab === 'charm' ? <CharmPage lang={lang} /> : tab === 'learn' ? <LearnPage lang={lang} /> : !showResults ? (
        <main className="wizard-card">
          {question && (
            <>
              <div className="progress-row">
                <p>{ui.question(safeQuestionIndex + 1, visibleQuestions.length)}</p>
              </div>
              <h2 ref={headingRef} tabIndex={-1}>{t(question.prompt)}</h2>
              {question.helperText && <p className="helper-text">{t(question.helperText)}</p>}
                <ul className="option-list" role={question.multiSelect ? 'group' : 'radiogroup'} aria-label={t(question.prompt)}>
                  {question.options?.map((option) => {
                    const isSelected = selectedOptions.includes(option)
                    return (
                      <li key={option}>
                        <label
                          className={`option-button${isSelected ? ' selected' : ''}`}
                        >
                          <input
                            className="check"
                            type={question.multiSelect ? 'checkbox' : 'radio'}
                            name={question.id}
                            checked={isSelected}
                            onChange={() => onToggleOption(option)}
                          />
                          <span>{t(option)}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              <div className="wizard-actions">
                <button
                  type="button"
                  onClick={onBack}
                  disabled={safeQuestionIndex === 0}
                  className="secondary"
                >
                  {ui.back}
                </button>
                <button type="button" onClick={onContinue} disabled={!canContinue}>
                  {safeQuestionIndex === visibleQuestions.length - 1
                    ? ui.seePlan
                    : ui.next}
                </button>
              </div>
            </>
          )}
        </main>
      ) : (
        <main className="results-shell">
          <h2 ref={headingRef} tabIndex={-1}>{ui.yourPlan}</h2>
          <p className="intro">{ui.safeContact}</p>
          {lang !== 'en' && <p className="notice-inline">{ui.planEnglishNote}</p>}

          {!activeCard && (
            <p className="notice-inline">
              {ui.noSteps} <a href="tel:211">211</a> {ui.noStepsEnd}
            </p>
          )}

          {activeCard && (
            <section className="slide-card" aria-live="polite">
              <div className="slide-header">
                <p>{ui.part(safeSlideIndex + 1, planCards.length)}</p>
                <p className={`category ${activeCard.category}`}>{ui.categories[activeCard.category]}</p>
              </div>
              <h3>{t(activeCard.title)}</h3>
              {activeCard.whyThisMatters && (
                <p>
                  <strong>{ui.why}</strong> {activeCard.whyThisMatters}
                </p>
              )}

              <div className="step-card">
                <p className="step-count">{ui.step(stepIndex + 1, activeCard.steps.length)}</p>
                <p className="step-text">{t(activeCard.steps[stepIndex])}</p>
              {stepResources.length > 0 && (
                <ul className="resource-list">
                  {stepResources.map((resource) => (
                    <li key={`${activeCard.id}-${resource.label}-${resource.url ?? resource.phone ?? ''}`} className="resource-card">
                      {resource.url && (() => {
                        const target = linkFor(lang, resource.url)
                        return (
                          <a href={target.href} target="_blank" rel="noreferrer">
                            {t(resource.label)} <span aria-hidden="true">↗</span>
                            {target.englishOnly && ` ${ui.englishPage}`}
                          </a>
                        )
                      })()}
                      {resource.note && <p className="resource-note">{t(resource.note)}</p>}
                      {resource.cost && <p className="resource-cost"><strong>{ui.cost}</strong> {t(resource.cost)}</p>}
                      {resource.phone && (
                        <p className="resource-phone">
                          <a className="call-link" href={`tel:${resource.phone.split(',')[0].replace(/[^\d]/g, '')}`}>{ui.call} {resource.phone}</a>
                        </p>
                      )}
                      {resource.requiresWalkthrough && resource.walkthrough && (
                        <details className="summary-panel walkthrough-panel">
                          <summary>{ui.pictures}</summary>
                          <div className="summary-panel-content">
                            <VisualWalkthrough walkthrough={walkthroughForLang(resource.walkthrough, lang)} lang={lang} />
                          </div>
                        </details>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              <h4>{ui.steps}</h4>
                {activeCard.steps.length > 1 && (
                  <div className="step-controls">
                    <button type="button" className="secondary" disabled={stepIndex === 0} onClick={() => goToStep(stepIndex - 1)}>
                      {ui.back}
                    </button>
                    <button type="button" disabled={onLastStep} onClick={() => goToStep(stepIndex + 1)}>
                      {ui.nextStep}
                    </button>
                  </div>
                )}
              </div>

              {onLastStep && (
                <>
              {Object.values(activeCard.usefulDocuments).some((list) => list.length > 0) && (
                <>
                  <h4>{ui.goodToKnow}</h4>
                  <div className="document-grid">
                    {DOCUMENT_BOXES.map(({ key, className }) =>
                      activeCard.usefulDocuments[key].length > 0 ? (
                        <div key={key} className={`info-card ${className}`}>
                          <h5>{ui.docBoxes[key]}</h5>
                          <ul>
                            {activeCard.usefulDocuments[key].map((item) => (
                              <li key={item}>{t(item)}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null,
                    )}
                  </div>
                </>
              )}

              {(activeCard.missingDocsPlan || activeCard.endGoal) && (
                <div className="supporting-message">
                  {activeCard.missingDocsPlan && (
                    <p>
                      <strong>{ui.nextLabel}</strong> {activeCard.missingDocsPlan}
                    </p>
                  )}
                  {activeCard.endGoal && (
                    <p>
                      <strong>{ui.goal}</strong> {activeCard.endGoal}
                    </p>
                  )}
                </div>
              )}

                </>
              )}
            </section>
          )}

          <div className="slide-controls">
            <button
              type="button"
              className="secondary"
              disabled={safeSlideIndex === 0}
              onClick={() => setCurrentSlideIndex(Math.max(safeSlideIndex - 1, 0))}
            >
              {ui.prevPart}
            </button>
            <button
              type="button"
              disabled={safeSlideIndex >= planCards.length - 1}
              onClick={() =>
                setCurrentSlideIndex(Math.min(safeSlideIndex + 1, planCards.length - 1))
              }
            >
              {ui.nextPart}
            </button>
          </div>

          <details className="summary-panel overview-panel">
            <summary>{ui.allParts}</summary>
            <div className="summary-panel-content">
              <section className="section-overview">
                <ul>
                  {planCards.map((card, index) => (
                    <li key={card.id}>
                      <button type="button" className="overview-link" onClick={() => setCurrentSlideIndex(index)}>
                        {index + 1}. {t(card.title)}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </details>

          <details className="summary-panel">
            <summary>{ui.myAnswers}</summary>
            <div className="summary-panel-content">
              <section className="answers-review">
                <ul>
                  {visibleQuestions.map((item) => (
                    <li key={item.id}>
                      <p>{t(item.prompt)}</p>
                      <p>{(activeAnswers[item.id]?.length ? activeAnswers[item.id].map(t) : [ui.noAnswer]).join(', ')}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </details>

          <details className="summary-panel">
            <summary>{ui.stillChecking}</summary>
            <div className="summary-panel-content">
              <section className="manual-review">
                <ul>
                  {REVIEW_NEEDED_ITEMS.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              </section>
            </div>
          </details>

          <div className="results-footer">
            <button type="button" className="secondary" onClick={onBack}>
              {ui.changeAnswers}
            </button>
            <button type="button" onClick={onStartOver}>
              {ui.startOver}
            </button>
          </div>

          <p className="disclaimer">
            {ui.disclaimer}
          </p>
          <a
            href="https://github.com/sv2026/skills-copilot-codespaces-vscode/issues/new?title=Outdated%20resource%20information&body=Please%20describe%20which%20resource%20or%20requirement%20needs%20review.%20Do%20not%20include%20personal%20information."
            target="_blank"
            rel="noreferrer"
          >
            {ui.report}
          </a>
        </main>
      )}
    </div>
  )
}

export default App
