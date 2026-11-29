import Lenis from 'lenis'
import { useEffect, useState } from 'react'

let lenis: Lenis | null = null

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 })
    let id = 0
    const raf = (t: number) => {
      lenis?.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

/** The data-dark value of the section under the fixed header ('' when set bare), or null over light. */
export function useOverDark(probe = 36) {
  const [dark, setDark] = useState<string | null>(null)
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const els = document.querySelectorAll<HTMLElement>('[data-dark]')
      let over: string | null = null
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= probe && r.bottom > probe) over = el.dataset.dark ?? ''
      })
      setDark(over)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    const mo = new MutationObserver(onScroll)
    mo.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      mo.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [probe])
  return dark
}

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}
