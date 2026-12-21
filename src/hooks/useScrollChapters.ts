import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const MOTION_QUERY =
  '(min-width: 62.5rem) and (min-height: 46rem) and (prefers-reduced-motion: no-preference)'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

function paintScene(scene: HTMLElement, distance: number) {
  const fade = clamp((Math.abs(distance) - 0.28) / 0.44, 0, 1)
  const phase = fade * fade * (3 - 2 * fade)
  const direction = Math.sign(distance)

  if (phase === 1 && scene.dataset.visible === 'false') return

  scene.dataset.visible = String(phase < 1)
  scene.style.setProperty('--scene-opacity', String(1 - phase))
  scene.style.setProperty('--text-offset', `${direction * phase * 126}px`)
  scene.style.setProperty('--wipe-start', `${direction > 0 ? phase * 84 : 0}%`)
  scene.style.setProperty('--wipe-end', `${direction < 0 ? phase * 84 : 0}%`)
  scene.style.setProperty('--art-offset', `${direction * phase * 52}px`)
  scene.style.setProperty('--art-turn', `${direction * phase * 176}deg`)
  scene.style.setProperty('--art-tilt', `${direction * phase * 14}deg`)
  scene.style.setProperty('--art-scale', String(1 - phase * 0.25))
}

export function useScrollChapters() {
  const storyRef = useRef<HTMLDivElement>(null)
  const [motion, setMotion] = useState(() => window.matchMedia(MOTION_QUERY).matches)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const preference = window.matchMedia(MOTION_QUERY)
    const update = () => setMotion(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const story = storyRef.current
    if (!story) return

    // Both layouts expose the same URLs. Align a copied link after React mounts its anchors.
    const alignHash = () => {
      const id = window.location.hash.slice(1)
      const destination = id && document.getElementById(id)
      if (destination && story.contains(destination)) {
        destination.scrollIntoView({ behavior: 'instant', block: 'start' })
      }
    }

    if (!motion) {
      alignHash()
      return
    }

    const scenes = Array.from(story.querySelectorAll<HTMLElement>('[data-scene]'))
    const stops = Array.from(story.querySelectorAll<HTMLElement>('[data-scroll-stop]'))
    let firstStop = 0
    let interval = 1
    let frame = 0
    let currentIndex = -1

    const render = () => {
      frame = 0
      const position = clamp((window.scrollY - firstStop) / interval, 0, scenes.length - 1)
      const nextIndex = Math.round(position)

      if (nextIndex !== currentIndex) {
        currentIndex = nextIndex
        setActive(nextIndex)
      }

      scenes.forEach((scene, index) => paintScene(scene, index - position))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const measure = () => {
      const firstTop = stops[0].getBoundingClientRect().top
      firstStop = window.scrollY + firstTop
      interval = Math.max(1, stops[1].getBoundingClientRect().top - firstTop)
      schedule()
    }

    alignHash()
    measure()
    cancelAnimationFrame(frame)
    render()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frame)
    }
  }, [motion])

  return { storyRef, motion, active }
}
