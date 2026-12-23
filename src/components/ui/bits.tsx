import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

export const CheckList = ({ items, columns = false, light = false }: { items: string[]; columns?: boolean; light?: boolean }) => (
  <ul className={`grid gap-x-8 gap-y-3 ${columns ? 'sm:grid-cols-2' : ''}`}>
    {items.map((item) => (
      <li key={item} className={`flex gap-3 ${light ? 'text-white' : 'text-navy'}`}>
        <Check size={20} strokeWidth={2.5} className={`mt-0.5 shrink-0 ${light ? 'text-brand' : 'text-brand-ink'}`} />{item}
      </li>
    ))}
  </ul>
)

/** Titre de section avec une phrase d'introduction facultative. */
export const SectionHead = ({ title, text, light = false, className = '' }: { title: ReactNode; text?: string; light?: boolean; className?: string }) => (
  <div className={`max-w-2xl ${className}`}>
    <h2 className={`heading ${light ? 'text-white' : ''}`}>{title}</h2>
    {text && <p className={`lead mt-4 ${light ? 'text-white/75' : ''}`}>{text}</p>}
  </div>
)

export const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.100 14.900l-.3-.2-2.900.8.8-2.800-.2-.3A8 8 0 0 1 12 4zM9 8c-.3 0-.7.1-1 .5-.3.4-1 1-1 2.400s1 2.800 1.200 3c.1.2 2 3.100 4.900 4.300 2.400 1 2.900.8 3.400.7.5-.1 1.700-.7 1.900-1.400.2-.7.2-1.300.2-1.400-.1-.1-.3-.2-.6-.4l-1.800-.9c-.3-.1-.5-.1-.7.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.200-.4-2.200-1.400-.8-.7-1.400-1.600-1.500-1.900-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.8-2C9.700 8 9.500 8 9.300 8H9z" />
  </svg>
)
