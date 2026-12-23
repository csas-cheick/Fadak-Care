import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Orbit } from '@/components/ui/Orbit'
import { site } from '@/data/site'

interface Props { title: string; intro?: string; trail?: { label: string; to: string }[]; children: ReactNode; aside?: ReactNode }

/** Page intérieure : titre de l'onglet, en-tête clair avec fil d'Ariane, puis contenu. */
export const Page = ({ title, intro, trail = [], aside, children }: Props) => (
  <>
    <title>{`${title} - ${site.name}`}</title>
    <section className="relative overflow-hidden bg-mist">
      <Orbit className="absolute -right-32 top-1/2 w-[620px] -translate-y-1/2 text-brand/70 max-lg:hidden" width={4} />
      <div className="shell relative grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-end lg:py-20">
        <div>
          <nav aria-label="Fil d’Ariane">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
              {[{ label: 'Accueil', to: '/' }, ...trail].map((item) => (
                <li key={item.to} className="flex items-center gap-2"><Link to={item.to} className="text-brand-ink underline-offset-4 hover:underline">{item.label}</Link><span aria-hidden="true">/</span></li>
              ))}
              <li aria-current="page" className="text-navy">{title}</li>
            </ol>
          </nav>
          <h1 className="display mt-4 max-w-3xl hyphens-auto">{title}</h1>
          {intro && <p className="lead mt-5 max-w-2xl">{intro}</p>}
        </div>
        {aside}
      </div>
    </section>
    {children}
  </>
)
