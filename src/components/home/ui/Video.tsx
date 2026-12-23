import { Play, X } from 'lucide-react'
import { useCallback, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { videoUrl } from '@/data/home'
import { useOverlay } from '@/hooks/useOverlay'

/** Bouton qui ouvre la vidéo dans une fenêtre. */
export function VideoButton({ className = '', children }: { className?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  useOverlay(open, close)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={children ? undefined : 'Voir la vidéo'} className={className}>
        {children ?? <Play size={26} fill="currentColor" />}
      </button>
      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Vidéo" onClick={close} className="fixed inset-0 z-[70] grid place-items-center bg-navy/80 p-4">
          <div onClick={(event) => event.stopPropagation()} className="relative aspect-video w-full max-w-4xl rounded-2xl bg-white">
            <button autoFocus type="button" onClick={close} aria-label="Fermer" className="absolute -top-14 right-0 grid size-11 place-items-center rounded-xl bg-white text-navy"><X size={20} /></button>
            {videoUrl
              ? <iframe src={videoUrl} title="Vidéo FadakCare" allowFullScreen className="size-full rounded-2xl" />
              : <p className="grid size-full place-items-center p-6 text-center text-xl font-semibold text-navy">Notre vidéo arrive bientôt.</p>}
          </div>
        </div>, document.body)}
    </>
  )
}
