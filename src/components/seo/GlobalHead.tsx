import interLatinUrl from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import { Helmet } from 'react-helmet-async'

export function GlobalHead() {
  return (
    <Helmet>
      <link
        rel="preload"
        href={interLatinUrl}
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    </Helmet>
  )
}
