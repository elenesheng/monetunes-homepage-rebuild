import { colorTokens, contrastPairs, minimumRatio } from '@/content/designSystem'
import { contrastRatio } from '@/lib/contrast'
import { useTokenColors } from './useTokenColors'

const swatch = (token: string) => ({ backgroundColor: `hsl(var(--${token}))` })

export function ColorTokens() {
  const colors = useTokenColors()

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {colorTokens.map((token) => (
          <li key={token} className="text-sm">
            <div className="h-16 rounded-md border border-border-default" style={swatch(token)} />
            <code className="mt-2 block text-fg-secondary">--{token}</code>
          </li>
        ))}
      </ul>
      <table className="mt-10 w-full text-left text-sm">
        <caption className="mb-3 text-left text-fg-secondary">
          Contrast of every pair in use (WCAG AA)
        </caption>
        <thead className="text-fg-muted">
          <tr>
            <th className="py-2 font-medium">Pair</th>
            <th className="py-2 font-medium">Where</th>
            <th className="py-2 font-medium">Ratio</th>
            <th className="py-2 font-medium">Needs</th>
          </tr>
        </thead>
        <tbody>
          {contrastPairs.map(({ fg, bg, use, where }) => {
            const [fgRgb, bgRgb] = [colors[fg], colors[bg]]
            const ratio = fgRgb && bgRgb ? contrastRatio(fgRgb, bgRgb) : null
            const passes = ratio !== null && ratio >= minimumRatio[use]
            return (
              <tr key={`${fg}-${bg}-${use}`} className="border-t border-border-subtle">
                <td className="py-2">
                  <span
                    className="rounded-sm px-2 py-1"
                    style={{ ...swatch(bg), color: `hsl(var(--${fg}))` }}
                  >
                    {fg} on {bg}
                  </span>
                </td>
                <td className="py-2 text-fg-secondary">{where}</td>
                <td className="py-2 tabular-nums">
                  {ratio === null ? '…' : `${ratio.toFixed(2)} ${passes ? 'pass' : 'fail'}`}
                </td>
                <td className="py-2 text-fg-secondary">{minimumRatio[use]}:1</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}
