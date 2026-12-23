import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef, type KeyboardEvent, type ReactNode } from 'react'

interface Props { label: string; children: ReactNode; trackClassName?: string; buttons?: string; arrow?: string }

/** Défilement horizontal natif : boutons, flèches du clavier et points d’arrêt. */
export function Carousel({ label, children, trackClassName = '', buttons = 'mt-6 flex gap-3', arrow = 'bg-white text-navy shadow-card hover:bg-brand hover:text-white' }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const move = (direction: 1 | -1) => {
    const element = track.current
    if (!element) return
    const step = (element.firstElementChild as HTMLElement | null)?.offsetWidth ?? element.clientWidth
    const max = element.scrollWidth - element.clientWidth
    const next = element.scrollLeft + direction * (step + 20)
    element.scrollTo({ left: next > max + 24 ? 0 : next < -24 ? max : next, behavior: 'smooth' })
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
  }
  const style = `grid size-12 place-items-center rounded-xl transition-colors ${arrow}`
  return (
    <div role="region" aria-label={label} className="min-w-0">
      <div ref={track} tabIndex={0} onKeyDown={onKey} className={`no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-2xl *:shrink-0 *:snap-start ${trackClassName}`}>{children}</div>
      <div className={buttons}>
        <button type="button" onClick={() => move(-1)} aria-label="Précédent" className={style}><ArrowLeft size={20} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Suivant" className={style}><ArrowRight size={20} /></button>
      </div>
    </div>
  )
}
