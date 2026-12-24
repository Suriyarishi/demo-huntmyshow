import { useId } from 'react'
import { Check, Clock3, Percent, Plus, X, Gift, IndianRupee } from 'lucide-react'

type Kind = 'coupon' | 'wallet' | 'card' | 'topup' | 'pending' | 'success' | 'failed' | 'gift'
export function Art({ kind }: { kind: Kind }) {
  const id = useId().replace(/[^a-z0-9]/gi, '')
  const paint = (s: string) => 'url(#' + id + s + ')'
  const metallic = (k: string, colors: string[]) => (
    <linearGradient key={k} id={id + k} x1="15%" y1="0%" x2="80%" y2="100%">
      {colors.map((c, i) => (
        <stop key={c} offset={i / (colors.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  )
  const Badge =
    kind === 'success'
      ? Check
      : kind === 'failed'
        ? X
        : kind === 'pending'
          ? Clock3
          : kind === 'gift'
            ? Gift
            : kind === 'topup'
              ? Plus
              : IndianRupee
  const mark = kind === 'failed' ? 'red' : kind === 'pending' ? 'gold' : kind === 'gift' ? 'purple' : 'teal'
  const coin = (x: number, y: number, r: number, rotate: number) => (
    <g transform={'translate(' + x + ' ' + y + ') rotate(' + rotate + ') scale(' + r / 20 + ' 1)'}>
      <circle cy="3" r="20" fill="#ad5a12" />
      <circle cy="1" r="20" fill="none" stroke="#ffbf4e" />
      <circle r="20" fill={paint('gold')} stroke="#fff0a9" strokeWidth="1.5" />
      <circle r="15" fill={paint('honey')} stroke="#cc7c17" />
      <IndianRupee x="-10" y="-10" size={20} strokeWidth={3.5} color="#fff5be" />
    </g>
  )
  return (
    <svg aria-hidden="true" className={'h-art ' + kind} viewBox="0 0 166 128" fill="none">
      <defs>
        {metallic('gold', ['#fffad6', '#ffd968', '#ffab1e', '#f48814'])}
        {metallic('honey', ['#dc8310', '#ffbc26', '#ffde71'])}
        {metallic('teal', ['#b0ffd9', '#26dd8a', '#00a25e', '#04654a'])}
        {metallic('purple', ['#f9dcff', '#ad87ff', '#7352d8', '#452192'])}
        {metallic('red', ['#ffdcb4', '#ff8561', '#c3402d'])}
        {metallic('navy', ['#51857b', '#144a47', '#072623'])}
      </defs>
      <ellipse cx="85" cy="112" rx="54" ry="6" fill="#002d26" opacity=".11" />
      {kind === 'coupon' ? (
        <g>
          <g transform="translate(73 57) rotate(-26)">
            <rect x="-47" y="-32" width="92" height="64" rx="10" fill="#6941a3" />
            <rect x="-47" y="-36" width="92" height="64" rx="10" fill={paint('purple')} stroke="#eedcff" />
            <path d="M17 -34V26" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" />
          </g>
          <g transform="translate(90 68) rotate(12)">
            <path
              id={id + 'ticket'}
              d="M-41 -33H41Q53 -33 53 -21V-9A9 9 0 0 0 53 9V21Q53 33 41 33H-41Q-53 33 -53 21V9A9 9 0 0 0 -53 -9V-21Q-53 -33 -41 -33Z"
              fill="#bd5511"
              transform="translate(0 5)"
            />
            <path
              d="M-41 -33H41Q53 -33 53 -21V-9A9 9 0 0 0 53 9V21Q53 33 41 33H-41Q-53 33 -53 21V9A9 9 0 0 0 -53 -9V-21Q-53 -33 -41 -33Z"
              fill={paint('gold')}
              stroke="#fff0a5"
              strokeWidth="2"
            />
            <path d="M24 -32V32" stroke="#ce6b08" strokeWidth="2.5" strokeDasharray="6 4" />
            <Percent color="#cf6313" x="-34" y="-19" size={45} strokeWidth={4} />
            <Percent x="-34" y="-22" size={45} color="#fff9db" strokeWidth={4} />
          </g>
        </g>
      ) : ['wallet', 'card', 'topup'].includes(kind) ? (
        <g transform="rotate(-10 83 64)">
          <rect x="29" y="33" width="109" height="74" rx="14" fill="#032f30" />
          <g transform="rotate(-10 75 48)">
            <rect x="40" y="18" width="84" height="55" rx="8" fill={paint('purple')} stroke="#e4d4ff" />
            <path d="M41 32H123" stroke="#563792" strokeWidth="7" />
          </g>
          {kind === 'wallet' && coin(98, 32, 18, 10)}
          <rect x="25" y="41" width="111" height="70" rx="14" fill="#023f37" />
          <rect
            x="25"
            y="37"
            width="111"
            height="70"
            rx="14"
            fill={paint(kind === 'card' ? 'navy' : 'teal')}
            stroke="#c5ffe2"
            strokeWidth="1.6"
          />
          {kind === 'card' ? (
            <>
              <rect x="39" y="53" width="23" height="17" rx="4" fill={paint('gold')} />
              <path d="M39 61H62M50 53V70" stroke="#90611d" />
              <path d="M40 87h14m6 0h14m6 0h14" stroke="#c4eee4" strokeWidth="4" strokeLinecap="round" />
              <circle cx="107" cy="57" r="9" fill="#fb9445" />
              <circle cx="118" cy="57" r="9" fill="#ffe55f" opacity=".85" />
            </>
          ) : (
            <>
              <rect
                x="31"
                y="43"
                width="99"
                height="58"
                rx="11"
                stroke="#dcffe3"
                strokeDasharray="3 3"
                opacity=".66"
              />
              <rect x="96" y="59" width="47" height="30" rx="10" fill={paint('navy')} />
              <circle cx="110" cy="74" r="6" fill={paint('gold')} />
            </>
          )}
          {kind === 'topup' ? (
            <g>
              <circle cx="109" cy="39" r="23" fill={paint('gold')} stroke="#fff4c4" />
              <Plus x="94" y="24" color="white" strokeWidth="4" size={30} />
            </g>
          ) : (
            coin(36, 87, 17, -14)
          )}
        </g>
      ) : (
        <g transform="rotate(-10 83 63)">
          <circle cx="83" cy="66" r="46" fill="#002d26" opacity=".58" />
          <circle cx="83" cy="61" r="46" fill={paint(mark)} stroke="#ffffffaa" strokeWidth="2" />
          <circle cx="83" cy="61" r="38" fill="none" stroke="#fff" strokeOpacity=".42" strokeWidth="2" />
          <Badge x="57" y="37" size={52} color="#002a2460" strokeWidth={3.5} />
          <Badge x="57" y="34" size={52} color="white" strokeWidth={3.5} />
          {kind === 'gift' && coin(124, 88, 17, 14)}
        </g>
      )}
      {[
        [22, 38, 7],
        [133, 17, 6],
        [145, 89, 8],
        [36, 110, 4],
        [12, 74, 3],
        [61, 10, 3],
      ].map(([x, y, k], i) => (
        <path
          key={i}
          transform={'translate(' + x + ' ' + y + ') scale(' + k / 10 + ')'}
          fill={i % 2 ? '#fff5c3' : '#ffca4d'}
          d="M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12"
        />
      ))}
    </svg>
  )
}
