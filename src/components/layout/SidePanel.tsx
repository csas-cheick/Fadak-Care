import { Check, X } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { site } from '@/data/site'
import { useOverlay } from '@/hooks/useOverlay'

/** Panneau d'informations ouvert depuis l'en-tête. */
export function SidePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  useOverlay(open, onClose)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-navy/60" onClick={onClose}>
      <aside role="dialog" aria-modal="true" aria-label="Informations" onClick={(event) => event.stopPropagation()} className="ml-auto h-full w-[400px] max-w-full overflow-y-auto bg-white px-7 pb-10 pt-4">
        <button autoFocus type="button" onClick={onClose} aria-label="Fermer" className="-ml-3 mb-3 grid size-11 place-items-center text-navy"><X /></button>
        <Logo />
        <p className="mt-5 leading-relaxed">{site.about}</p>
        <h2 className="mb-4 mt-9 text-xl font-semibold">Nous contacter</h2>
        <ul className="space-y-3">
          {[site.city, site.email, site.phone].map((line) => <li key={line} className="flex gap-3"><Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-brand-ink" />{line}</li>)}
        </ul>
        <h2 className="mb-4 mt-9 text-xl font-semibold">Suivez-nous</h2>
        <SocialLinks className="gap-1.5" itemClassName="size-11 rounded-full bg-mist text-navy" />
      </aside>
    </div>
  )
}
