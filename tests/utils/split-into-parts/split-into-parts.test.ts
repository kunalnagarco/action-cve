import { describe, it, expect } from 'vitest'

import { splitIntoParts } from '../../../src/utils'

const sumUpTo = (max: number) => (part: number[]): boolean =>
  part.reduce((sum, n) => sum + n, 0) <= max

describe('splitIntoParts', () => {
  it('returns no parts for no items', () => {
    expect(splitIntoParts([], () => true)).toEqual([])
  })

  it('keeps everything together when it fits', () => {
    expect(splitIntoParts([1, 2, 3], sumUpTo(6))).toEqual([[1, 2, 3]])
  })

  it('starts a new part when the next item does not fit', () => {
    expect(splitIntoParts([3, 3, 3, 1], sumUpTo(6))).toEqual([[3, 3], [3, 1]])
  })

  it('gives an item that never fits its own part', () => {
    expect(splitIntoParts([1, 9, 1], sumUpTo(6))).toEqual([[1], [9], [1]])
  })
})
