import { describe, expect, it } from 'vitest'
import { linkFor } from './i18nLinks'

describe('linkFor', () => {
  it('keeps English links in English', () => {
    expect(linkFor('en', 'https://www.washingtonconnection.org/')).toEqual({
      href: 'https://www.washingtonconnection.org/', englishOnly: false,
    })
  })

  it('uses Spanish pages in Spanish and marks English-only pages', () => {
    expect(linkFor('es', 'https://www.washingtonconnection.org/').href).toContain('locale=es_es')
    expect(linkFor('es', 'https://www.nwirp.org/').englishOnly).toBe(true)
  })
})
