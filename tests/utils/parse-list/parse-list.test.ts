import { describe, it, expect } from 'vitest'

import { parseList } from '../../../src/utils/parse-list'

describe('parseList', () => {
  it('splits on commas', () => {
    expect(parseList('high,critical')).toEqual(['high', 'critical'])
  })

  it('trims whitespace and newlines around entries', () => {
    expect(parseList(' critical, high ,\n low')).toEqual(['critical', 'high', 'low'])
  })

  it('drops empty entries', () => {
    expect(parseList('npm,,pip,')).toEqual(['npm', 'pip'])
  })

  it('returns an empty list for an empty input', () => {
    expect(parseList('')).toEqual([])
  })
})
