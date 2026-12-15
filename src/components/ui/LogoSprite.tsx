import { LOGO_MARK_ID, LOGO_WORDMARK_ID, MARK_PATH, WORDMARK_PATH } from '@/assets/logoPaths'

export function LogoSprite() {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0">
      <defs>
        <path id={LOGO_MARK_ID} fillRule="evenodd" d={MARK_PATH} />
        <path id={LOGO_WORDMARK_ID} fillRule="evenodd" d={WORDMARK_PATH} />
      </defs>
    </svg>
  )
}
