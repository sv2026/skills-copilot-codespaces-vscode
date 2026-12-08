import { describe, expect, it } from 'vitest'
import { QUESTIONS } from './recommendationLogic'
import { REVIEW_NEEDED_ITEMS } from './resourceData'
import { UI, translate } from './i18n'

describe('Spanish', () => {
  it('translates every question, helper text, answer and review note', () => {
    const english = [
      ...QUESTIONS.flatMap((q) => [q.prompt, q.helperText, ...(q.options ?? [])]),
      ...REVIEW_NEEDED_ITEMS,
    ].filter((text): text is string => Boolean(text))
    const missing = english.filter((text) => translate('es', text) === text)
    expect(missing).toEqual([])
  })

  it('has the same screen labels as English', () => {
    expect(Object.keys(UI.es)).toEqual(Object.keys(UI.en))
    expect(Object.keys(UI.es.docBoxes)).toEqual(Object.keys(UI.en.docBoxes))
  })
})
