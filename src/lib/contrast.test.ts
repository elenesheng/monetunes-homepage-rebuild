import { describe, expect, it } from 'vitest'
import { contrastRatio, parseHslChannels } from './contrast'

describe('contrast', () => {
  it('parses HSL channel tokens', () => {
    expect(parseHslChannels('0 0% 100%')).toEqual([1, 1, 1])
    expect(parseHslChannels('not a color')).toBeNull()
  })

  it('matches the WCAG reference values', () => {
    const white = parseHslChannels('0 0% 100%')
    const black = parseHslChannels('0 0% 0%')
    if (!white || !black) throw new Error('parse failed')
    expect(contrastRatio(white, black)).toBeCloseTo(21, 5)
    expect(contrastRatio(black, white)).toBeCloseTo(21, 5)
  })
})
