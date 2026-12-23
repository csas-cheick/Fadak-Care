import type { ReactNode } from 'react'
import { useInView } from '../useInView'

interface Props { children: ReactNode; from?: 'bottom' | 'left' | 'right'; delay?: number; className?: string }

export function Reveal({ children, from = 'bottom', delay = 0, className = '' }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal from-${from} ${inView ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}
