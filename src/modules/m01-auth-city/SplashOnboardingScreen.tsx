import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import splashDiscoverImg from '../../assets/generated/splash-01-discover.jpg'
import splashSeatsFoodImg from '../../assets/generated/splash-02-seats-food.jpg'
import splashTicketPunchImg from '../../assets/generated/splash-03-ticket-punch.jpg'
import { HuntWordmark } from '../../components/design-system/Primitives'
import type { UIPreviewState } from '../../types/huntmyshow'

// Clip in image coordinates so the three light studio renders stay opaque over the moving film.
const silhouettes = [
  <>
    <path
      d="M91 173L224 99L231 114L122 177L242 146L248 164L245 166L260 215L271 152L251 140L252 134L255 133L267 85L253 69L258 61L401 88L400 94L388 105L381 105L375 156L381 157L373 168L371 181L356 187L359 168L342 165L336 194L282 207L292 155L299 145L298 138Q300 120 308 115L319 116Q338 123 339 151L336 155L342 165L359 168L371 181L396 170L402 211L334 235Q355 245 364 268L379 238Q402 233 412 255L387 307L381 305L343 368L339 376L325 370L330 355C279 371 238 337 237 295L204 326L218 341L181 351L166 319L187 311L171 301L206 276L145 295Q132 297 129 284L105 207Z"
      fillRule="evenodd"
    />
    <path d="M261 218L271 153L292 154L282 210M277 136Q279 106 307 104L307 114Q294 116 291 137M336 197L342 164L366 169L355 192M321 100Q353 103 356 155L342 153Q340 125 319 115M307 139L333 131L340 165L317 174L314 164Q327 155 310 149Z" />
    <path d="M380 127Q409 128 410 148L419 183Q417 202 400 207L390 170Q426 134 380 127M117 246Q64 277 137 315L181 319L200 341Q123 370 102 333L88 292Q84 268 117 246" />
    {[
      [127, 116, 12],
      [157, 107, 3],
      [226, 76, 5],
      [244, 93, 5],
      [88, 237, 8],
      [74, 218, 3],
      [233, 356, 9],
      [389, 335, 7],
      [417, 225, 6],
      [432, 205, 3],
      [428, 240, 4],
    ].map(([x, y, r]) => (
      <circle key={x} cx={x} cy={y} r={r} />
    ))}
  </>,
  <path d="M58 251L81 240L78 211Q84 205 107 217L108 227L124 219L122 192L129 188L158 195L159 172L168 170L186 177L213 163L213 56L221 48Q324 56 401 109L403 115L401 216Q426 222 420 251L407 265L404 293L425 296L428 284L443 275L444 278L431 287L429 295Q443 296 436 316Q478 354 412 368Q345 373 336 342Q332 326 354 313L352 294L271 345Q248 357 222 346L65 280Q56 275 58 251Z" />,
  <>
    <path d="M74 186L265 81Q282 92 285 69L337 41Q352 54 371 47L391 77L390 86C360 109 387 135 422 123L444 154L442 163Q430 169 436 186L434 192L385 220Q364 210 362 234L167 346Q153 332 132 339L113 305L113 298C144 269 115 247 84 257L64 222L64 216Q80 206 74 186Z" />
    <path
      d="M92 73L104 62Q94 46 110 42L124 53L129 36Q151 32 149 51L163 52L171 94L142 117L105 112ZM375 333C329 221 454 247 416 304L384 334Z"
      fillRule="evenodd"
    />
    <ellipse cx="299" cy="335" rx="31" ry="24" transform="rotate(29 299 335)" />
  </>,
]
const SLIDES = [
  {
    image: splashDiscoverImg,
    title: 'Find your',
    highlight: 'next show',
    body: 'Explore movies and live events happening in your city.',
  },
  {
    image: splashSeatsFoodImg,
    title: 'Your seat,',
    highlight: 'your snacks',
    body: 'Pick your seats and add a snack where available.',
  },
  {
    image: splashTicketPunchImg,
    title: 'One scan',
    highlight: 'and you’re in',
    body: 'Show your ticket at the gate. A successful scan punches your pass.',
  },
]

interface SplashOnboardingProps {
  slideIdx: number
  setSlideIdx: (index: number) => void
  previewState: UIPreviewState
  reducedMotion: boolean
  onStartLogin: () => void
  onBrowseGuest: () => void
}

export function SplashOnboardingScreen({
  slideIdx,
  setSlideIdx,
  previewState,
  reducedMotion,
  onStartLogin,
  onBrowseGuest,
}: SplashOnboardingProps) {
  const [showSplash, setShowSplash] = useState(previewState === 'loading')

  useEffect(() => {
    if (previewState === 'loading') {
      setShowSplash(true)
      return
    }
    setShowSplash(false)
  }, [previewState])

  const startX = useRef<number | null>(null)
  const slide = SLIDES[slideIdx]
  const isLast = slideIdx === SLIDES.length - 1

  // Brand Splash Screen (Loading state pill in Inspector Rail)
  if (showSplash) {
    return (
      <div className="flex-1 flex flex-col items-center justify-between bg-[#04BB49] text-white px-7 py-10 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[280px] h-[280px] rounded-full bg-white/18 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-[260px] h-[260px] rounded-full bg-[#014D1E]/28 blur-3xl"
          aria-hidden="true"
        />

        <div className="w-full flex justify-end relative z-10">
          <span className="px-2.5 py-1 rounded-full bg-white/18 border border-white/25 text-[10px] font-bold uppercase tracking-[0.06em]">
            C01 · Splash
          </span>
        </div>

        <div className="flex flex-col items-center text-center relative z-10">
          <motion.img
            src="/assets/brand/icon.svg"
            alt=""
            width={172}
            height={172}
            className="mb-6 rounded-[39px] shadow-[0_26px_52px_-16px_rgba(1,77,30,0.44)]"
            initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          />
          <h1
            className="text-[30px] font-extrabold tracking-[-0.035em] leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              textShadow: '0 2px 6px rgba(1,77,30,0.22)',
            }}
          >
            HuntMyShow
          </h1>
          <p className="mt-2.5 text-[14px] font-medium text-white/90 max-w-[240px]">
            Movies, live events & venues — ticketed beautifully.
          </p>
        </div>

        <div className="relative z-10 w-full flex flex-col items-center gap-3">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="w-2 h-2 rounded-full bg-white"
                animate={
                  reducedMotion ? { opacity: 0.7 } : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }
                }
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay: dot * 0.18,
                }}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold tracking-[0.04em] uppercase text-white/80">
            Loading your city experience…
          </span>
        </div>
      </div>
    )
  }
  const duration = reducedMotion ? 0 : 0.65
  const next = () => (isLast ? onBrowseGuest() : setSlideIdx(slideIdx + 1))
  const previous = () => setSlideIdx(Math.max(0, slideIdx - 1))
  return (
    <div className="welcome" role="region" aria-label="Introduction" aria-roledescription="carousel">
      <header>
        {slideIdx > 0 ? (
          <button aria-label="Previous slide" onClick={previous}>
            <ChevronLeft size={23} />
          </button>
        ) : (
          <HuntWordmark />
        )}
        {!isLast && <button onClick={onBrowseGuest}>Skip</button>}
      </header>
      <div
        className="reel-window"
        onTouchStart={(event) => {
          startX.current = event.touches[0].clientX
        }}
        onTouchEnd={(event) => {
          const distance =
            event.changedTouches[0].clientX - (startX.current ?? event.changedTouches[0].clientX)
          if (distance < -48 && !isLast) next()
          if (distance > 48 && slideIdx > 0) previous()
          startX.current = null
        }}
      >
        <motion.div
          className="reel"
          initial={false}
          animate={{ x: (-100 * slideIdx) / SLIDES.length + '%' }}
          transition={{ duration, ease: [0.65, 0, 0.18, 1] }}
        >
          <svg className="film" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="filmTint" x1="0" y1="0" x2="1" y2=".3">
                <stop stopColor="#04BB49" />
                <stop offset=".26" stopColor="#74edaa" />
                <stop offset=".48" stopColor="#02b261" />
                <stop offset=".76" stopColor="#5fe499" />
                <stop offset="1" stopColor="#04bb49" />
              </linearGradient>
              <path id="ribbon" d="M-60 270 C150 300 175 25 400 300 S685 552 800 300 S1060 35 1260 340" />
            </defs>
            <g fill="none">
              <use href="#ribbon" stroke="url(#filmTint)" strokeWidth="86" />
              <use href="#ribbon" stroke="white" strokeOpacity=".82" strokeWidth="66" strokeDasharray="6 9" />
              <use href="#ribbon" stroke="url(#filmTint)" strokeWidth="53" />
            </g>
          </svg>
          {SLIDES.map((item, index) => (
            <section key={item.title} className="reel-slide" aria-hidden={index !== slideIdx}>
              <div className="reel-art">
                <motion.svg
                  viewBox="0 0 504 433.33"
                  aria-hidden="true"
                  initial={false}
                  animate={
                    index === slideIdx
                      ? { scale: 1, rotate: 0 }
                      : { scale: 0.85, rotate: index < slideIdx ? -9 : 9 }
                  }
                  transition={{ duration: duration * 1.2, ease: [0.22, 0.65, 0.25, 1.12] }}
                >
                  <defs>
                    <clipPath id={'intro-cut-' + index}>{silhouettes[index]}</clipPath>
                  </defs>
                  <image
                    href={item.image}
                    width="504"
                    height="896"
                    y="-231.333"
                    clipPath={'url(#intro-cut-' + index + ')'}
                  />
                </motion.svg>
              </div>
              <motion.div
                className="reel-copy"
                initial={false}
                animate={{ opacity: index === slideIdx ? 1 : 0, y: index === slideIdx ? 0 : 16 }}
                transition={{ duration: duration * 0.54, delay: index === slideIdx ? duration * 0.46 : 0 }}
              >
                <h1>
                  {item.title}
                  <br />
                  {item.highlight}
                </h1>
                <p>{item.body}</p>
              </motion.div>
            </section>
          ))}
        </motion.div>
      </div>
      <footer>
        <span role="status" className="sr-only">
          {slideIdx + 1} of 3. {slide.title} {slide.highlight} {slide.body}
        </span>
        <button className="advance" aria-label={isLast ? 'Explore as guest' : 'Next'} onClick={next}>
          <span className="reel-next">
            <svg viewBox="0 0 80 80" fill="none" aria-hidden>
              <motion.rect
                x="2"
                y="2"
                width="76"
                height="76"
                rx="25"
                stroke="var(--color-hunt-green)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: (slideIdx + 1) / SLIDES.length }}
                transition={{ duration, ease: 'easeInOut' }}
              />
            </svg>
            <motion.span
              initial={false}
              animate={{ rotate: reducedMotion ? 0 : slideIdx * 90 }}
              transition={{ duration: duration * 0.88, ease: [0.45, 0, 0.18, 1.24] }}
            >
              <motion.span
                key={slideIdx}
                initial={reducedMotion ? false : { backgroundColor: 'var(--color-hunt-green-press)' }}
                animate={{ backgroundColor: 'var(--color-hunt-green)' }}
                transition={{ duration: duration * 0.88 }}
              >
                <span style={{ transform: reducedMotion ? 'none' : 'rotate(' + -slideIdx * 90 + 'deg)' }}>
                  {isLast ? <Check size={27} /> : <ChevronRight size={28} />}
                </span>
              </motion.span>
            </motion.span>
          </span>
          {isLast && <span className="guest-label">Explore as guest</span>}
        </button>
        <button className="welcome-signin" onClick={onStartLogin}>
          Sign in with mobile
        </button>
      </footer>
    </div>
  )
}
