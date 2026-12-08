import { describe, expect, it } from 'vitest'
import { OPT } from './options'
import { COUNTY_OPTIONS, QUESTIONS, getCardsForAnswers, type AnswerMap } from './recommendationLogic'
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

const PROPER_NAMES = ['Washington Connection', 'Northwest Immigrant Rights Project']

describe('plan cards in Spanish', () => {
  it('translates every title, step, note, cost and document', () => {
    const allOf = (group: Record<string, string>) => Object.values(group)
    const needs = allOf(OPT.needs)
    const combos: AnswerMap[] = []
    const extras: AnswerMap[] = [
      {},
      { kidsNeeds: allOf(OPT.kids), schoolNeeds: ['x'] },
      { docs: allOf(OPT.docs) },
      { benefits: allOf(OPT.benefits), pendingBenefits: allOf(OPT.pending) },
    ]
    for (const county of [undefined, ...COUNTY_OPTIONS]) {
      for (const extra of extras) {
        combos.push({ needs, ...extra, ...(county ? { county: [county] } : {}) })
        for (const need of needs) combos.push({ needs: [need], ...extra, ...(county ? { county: [county] } : {}) })
      }
    }
    for (const urgency of Object.values(OPT.urgency ?? {})) combos.push({ needs, urgency: [urgency as string] })
    const missing = new Set<string>()
    const check = (text?: string) => {
      if (text && !PROPER_NAMES.includes(text) && translate('es', text) === text) missing.add(text)
    }
    for (const answers of combos) {
      for (const card of getCardsForAnswers(answers)) {
        check(card.title)
        card.steps.forEach(check)
        card.resources.forEach((r) => {
          check(r.label)
          check(r.note)
          check(r.cost)
        })
        Object.values(card.usefulDocuments).flat().forEach(check)
      }
    }
    expect([...missing]).toEqual([])
  })
})
