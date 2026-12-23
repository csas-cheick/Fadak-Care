import { useEffect, useState } from 'react'
import { useInView } from '../useInView'

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1400
    const start = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const progress = duration ? Math.min((now - start) / duration, 1) : 1
      setValue(Math.round(to * (1 - (1 - Math.max(progress, 0)) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [inView, to])
  return <span ref={ref}>{value}{suffix}</span>
}
