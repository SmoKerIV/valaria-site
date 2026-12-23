import type { ScrollSmoother } from 'gsap/ScrollSmoother'
import type { ScrollTrigger } from 'gsap/ScrollTrigger'

// One smoother for the whole site. Touch and reduced-motion visitors never load GSAP and scroll natively.
let smoother: ScrollSmoother | undefined
let trigger: typeof ScrollTrigger | undefined

async function create() {
  if (smoother || !matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches)
    return
  const [{ gsap }, { ScrollTrigger }, { ScrollSmoother }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('gsap/ScrollSmoother'),
  ])
  if (smoother || !document.querySelector('#smooth-wrapper'))
    return
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
  trigger = ScrollTrigger
  smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 0.7,
    smoothTouch: false,
    ignoreMobileResize: true,
  })
}

function kill() {
  smoother?.kill()
  smoother = undefined
}

/** Jump to the top at once. Jumping when already there would freeze ScrollSmoother's next scroll. */
function toTop() {
  if (!smoother) {
    if (window.scrollY)
      window.scrollTo(0, 0)
    return
  }
  // GSAP puts recorded offsets back on refresh, so forget them first.
  trigger?.clearScrollMemory('manual')
  if (window.scrollY || smoother.scrollTop())
    smoother.scrollTop(0)
  trigger?.refresh()
}

export function useScrollSmoother() {
  return { create, kill, toTop }
}
