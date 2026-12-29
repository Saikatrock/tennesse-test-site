import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'

const rain = Array.from({ length: 64 }, (_, index) => ({
  left: `${(index * 61 + 8) % 100}%`,
  delay: `${-((index * 13) % 43) / 10}s`,
  duration: `${1.35 + (index % 7) * 0.19}s`,
  height: `${28 + (index % 7) * 11}px`,
  opacity: 0.24 + (index % 5) * 0.1,
}))
function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function IntroSplash() {
  const [visible, setVisible] = useState<boolean>(shouldPlayIntro)
  const root = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!visible || !root.current) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const finish = () => {
      setVisible(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKeyDown)

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: finish })
      timeline.to({}, { duration: 0.55 })
        .fromTo('.cinematic-squeegee', { x: -window.innerWidth * 0.72 }, { x: window.innerWidth * 0.72, duration: 1.8, ease: 'power2.inOut' })
        .fromTo('.cinematic-clear-layer', { '--wipe-progress': '0%' }, { '--wipe-progress': '100%', duration: 1.8, ease: 'none' }, '<')
        .to('.cinematic-rain', { opacity: 0, duration: 0.48, ease: 'power1.out' }, '-=0.42')
        .fromTo('.cinematic-logo', { autoAlpha: 0, scale: 0.93, y: 8 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.85, ease: 'power3.out' }, '+=0.12')
        .fromTo('.cinematic-logo-glow', { autoAlpha: 0, scale: 0.72 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, '<')
        .fromTo('.cinematic-sparkle', { autoAlpha: 0, x: -150, scale: 0.4 }, { autoAlpha: 1, x: 150, scale: 1, duration: 0.8, ease: 'power2.inOut' }, '-=0.48')
        .to('.cinematic-sparkle', { autoAlpha: 0, duration: 0.3 }, '-=0.12')
        .to(root.current, { autoAlpha: 0, duration: 0.78, ease: 'power2.inOut' }, '+=0.22')
    }, root)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      ctx.revert()
      document.body.style.overflow = previousOverflow
    }
  }, [visible])

  if (!visible) return null

  return <div ref={root} className="cinematic-intro" role="dialog" aria-modal="true" aria-label="Tennessee Transparent intro">
    <div className="cinematic-wet-background"><img src="/intro-before.png" alt=""/><span/></div>
    <div className="cinematic-rain" aria-hidden="true">{rain.map((item, index) => <i key={index} style={{ left: item.left, animationDelay: item.delay, animationDuration: item.duration, height: item.height, opacity: item.opacity } as CSSProperties}/>)}</div>
    <div className="cinematic-clear-layer" aria-hidden="true"><img src="/intro-after.jpeg" alt=""/><span/></div>
    <div className="cinematic-reflection" aria-hidden="true"/>
    <div className="cinematic-squeegee" aria-hidden="true"><svg viewBox="0 0 330 170" role="presentation">
      <defs><linearGradient id="squeegee-metal" x1="0" x2="1"><stop stopColor="#5d7180"/><stop offset=".24" stopColor="#f5fbff"/><stop offset=".52" stopColor="#a8bac5"/><stop offset=".8" stopColor="#eef6f9"/><stop offset="1" stopColor="#607783"/></linearGradient><linearGradient id="squeegee-grip" x1="0" x2="1"><stop stopColor="#101820"/><stop offset=".45" stopColor="#364957"/><stop offset="1" stopColor="#0d151a"/></linearGradient></defs>
      <path d="M34 34h246v16H34z" fill="#08151d"/><path d="M38 35h238v8H38z" fill="url(#squeegee-metal)"/><path d="M155 47l99 111" fill="none" stroke="#0b151b" strokeWidth="20" strokeLinecap="round"/><path d="M155 47l99 111" fill="none" stroke="url(#squeegee-grip)" strokeWidth="14" strokeLinecap="round"/><path d="M157 49l92 104" fill="none" stroke="#c7d6dd" strokeWidth="2" strokeLinecap="round" opacity=".75"/><path d="M28 34h258" stroke="#f4fcff" strokeWidth="2" opacity=".72"/>
    </svg></div>
    <div className="cinematic-logo-wrap"><span className="cinematic-logo-glow" aria-hidden="true"/><img className="cinematic-logo" src="/logo.png" alt="Tennessee Transparent Window Cleaning"/><span className="cinematic-sparkle" aria-hidden="true"/></div>
  </div>
}
