import { useSyncExternalStore } from 'react'
import { colorTokens, type ColorToken } from '@/content/designSystem'
import { parseHslChannels, type Rgb } from '@/lib/contrast'

type TokenColors = Partial<Record<ColorToken, Rgb>>

const serverSnapshot: TokenColors = {}
let clientSnapshot: TokenColors | undefined

function resolveToken(styles: CSSStyleDeclaration, token: ColorToken): string {
  const raw = styles.getPropertyValue(`--${token}`).trim()
  const reference = /^var\((--[\w-]+)\)$/.exec(raw)?.[1]
  return reference ? styles.getPropertyValue(reference).trim() : raw
}

function readTokenColors(): TokenColors {
  if (clientSnapshot) return clientSnapshot
  const styles = getComputedStyle(document.documentElement)
  clientSnapshot = Object.fromEntries(
    colorTokens.flatMap((token) => {
      const rgb = parseHslChannels(resolveToken(styles, token))
      return rgb ? [[token, rgb] as const] : []
    }),
  )
  return clientSnapshot
}

const subscribe = () => () => undefined

export function useTokenColors(): TokenColors {
  return useSyncExternalStore(subscribe, readTokenColors, () => serverSnapshot)
}
