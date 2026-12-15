import { describe, expect, it } from 'vitest'
import { formatDate } from './formatDate'

describe('formatDate', () => {
  it.each([
    ['2026-11-20', 'November 20, 2026'],
    ['2026-12-01', 'December 1, 2026'],
    ['2027-01-09', 'January 9, 2027'],
  ])('formats %s without depending on the locale or time zone', (iso, expected) => {
    expect(formatDate(iso)).toBe(expected)
  })
})
