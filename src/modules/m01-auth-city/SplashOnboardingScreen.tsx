import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import splashDiscoverImg from '../../assets/generated/splash-01-discover.jpg';
import splashSeatsFoodImg from '../../assets/generated/splash-02-seats-food.jpg';
import splashTicketPunchImg from '../../assets/generated/splash-03-ticket-punch.jpg';
import { HuntWordmark } from '../../components/design-system/Primitives';
import type { UIPreviewState } from '../../types/huntmyshow';

const SLIDES = [
  { image:splashDiscoverImg, title:'Find your', highlight:'next show', body:'Explore movies and live events happening in your city.' },
  { image:splashSeatsFoodImg, title:'Your seat,', highlight:'your snacks', body:'Pick your seats and add a snack where available.' },
  { image:splashTicketPunchImg, title:'One scan', highlight:'and you’re in', body:'Show your ticket at the gate. A successful scan punches your pass.' },
]

interface SplashOnboardingProps {
  slideIdx: number
  setSlideIdx: (index:number) => void
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onStartLogin: () => void;
  onBrowseGuest: () => void;
}

export function SplashOnboardingScreen({ slideIdx, setSlideIdx,
  previewState,
  reducedMotion,
  onStartLogin,
  onBrowseGuest,
}: SplashOnboardingProps) {
  const [showSplash, setShowSplash] = useState(previewState === 'loading');


  useEffect(() => {
    if (previewState === 'loading') {
      setShowSplash(true);
      return;
    }
    setShowSplash(false);
  }, [previewState]);

  const startX = useRef<number | null>(null)
  const slide = SLIDES[slideIdx];
  const isLast = slideIdx === SLIDES.length - 1;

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
                  reducedMotion
                    ? { opacity: 0.7 }
                    : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }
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
  const duration = reducedMotion ? 0 : .65
  const next = () => isLast ? onBrowseGuest() : setSlideIdx(slideIdx + 1)
  const previous = () => setSlideIdx(Math.max(0, slideIdx - 1))
  return <div className="welcome" role="region" aria-label="Introduction" aria-roledescription="carousel">
    <header>
      {slideIdx > 0 ? <button aria-label="Previous slide" onClick={previous}><ChevronLeft size={23}/></button> : <HuntWordmark />}
      {!isLast && <button onClick={onBrowseGuest}>Skip</button>}
    </header>
    <div className="reel-window"
      onTouchStart={event=>{startX.current=event.touches[0].clientX}}
      onTouchEnd={event=>{
        const distance = event.changedTouches[0].clientX - (startX.current ?? event.changedTouches[0].clientX)
        if (distance < -48 && !isLast) next()
        if (distance > 48 && slideIdx > 0) previous()
        startX.current = null
      }}>
      <motion.div className="reel" initial={false} animate={{x:(-100 * slideIdx / SLIDES.length)+'%'}}
        transition={{duration,ease:[.65,0,.18,1]}}>
        <svg className="film" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="filmTint" x1="0" y1="0" x2="1" y2=".3">
              <stop stopColor="#04BB49"/><stop offset=".26" stopColor="#74edaa"/>
              <stop offset=".48" stopColor="#02b261"/><stop offset=".76" stopColor="#5fe499"/>
              <stop offset="1" stopColor="#04bb49"/>
            </linearGradient>
            <path id="ribbon" d="M-60 270 C150 300 175 25 400 300 S685 552 800 300 S1060 35 1260 340"/>
          </defs>
          <g fill="none">
            <use href="#ribbon" stroke="url(#filmTint)" strokeWidth="86"/>
            <use href="#ribbon" stroke="white" strokeOpacity=".82" strokeWidth="66" strokeDasharray="6 9"/>
            <use href="#ribbon" stroke="url(#filmTint)" strokeWidth="53"/>
          </g>
        </svg>
        {SLIDES.map((item,index)=><section key={item.title} className="reel-slide" aria-hidden={index!==slideIdx}>
          <div className="reel-art">
            <motion.img src={item.image} alt="" initial={false}
              animate={index===slideIdx ? {scale:1, rotate:0} : {scale:.85, rotate:index < slideIdx ? -9 : 9}}
              transition={{duration:duration*1.2,ease:[.22,.65,.25,1.12]}}/>
          </div>
          <motion.div className="reel-copy" initial={false}
            animate={{opacity:index===slideIdx?1:0,y:index===slideIdx?0:16}}
            transition={{duration:duration*.54,delay:index===slideIdx?duration*.46:0}}>
            <h1>{item.title}<br/>{item.highlight}</h1>
            <p>{item.body}</p>
          </motion.div>
        </section>)}
      </motion.div>
    </div>
    <footer>
      <span role="status" className="sr-only">{slideIdx+1} of 3. {slide.title} {slide.highlight} {slide.body}</span>
      <button className="advance" aria-label={isLast?'Explore as guest':'Next'} onClick={next}>
        <span className="reel-next">
        <svg viewBox="0 0 80 80" fill="none" aria-hidden>
          <motion.rect x="2" y="2" width="76" height="76" rx="25" stroke="var(--color-hunt-green)" strokeWidth="3"
            strokeLinecap="round" initial={false} animate={{pathLength:(slideIdx+1)/SLIDES.length}}
            transition={{duration,ease:'easeInOut'}} />
        </svg>
        <motion.span initial={false}
          animate={{rotate:reducedMotion?0:slideIdx*90}}
          transition={{duration:duration*.88,ease:[.45,0,.18,1.24]}}>
          <motion.span key={slideIdx} initial={reducedMotion?false:{backgroundColor:'var(--color-hunt-green-press)'}}
            animate={{backgroundColor:'var(--color-hunt-green)'}} transition={{duration:duration*.88}}>
            <span style={{transform:reducedMotion?'none':'rotate('+(-slideIdx*90)+'deg)'}}>
              {isLast ? <Check size={27} /> : <ChevronRight size={28}/>}
            </span>
          </motion.span>
        </motion.span>
        </span>
        {isLast && <span className="guest-label">Explore as guest</span>}
      </button>
      <button className="welcome-signin" onClick={onStartLogin}>Sign in with mobile</button>
    </footer>
  </div>
}
