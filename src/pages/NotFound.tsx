import { Button } from '@/components/ui/Button'
import { Orbit } from '@/components/ui/Orbit'
import { site } from '@/data/site'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <title>{`Page introuvable - ${site.name}`}</title>
      <Orbit className="absolute -right-40 top-1/2 w-[700px] -translate-y-1/2 text-brand/60 max-md:hidden" width={4} />
      <div className="shell relative py-24 lg:py-36">
        <p className="font-medium text-brand-ink">Erreur 404</p>
        <h1 className="display mt-3 max-w-2xl">Cette page n’existe pas ou a été déplacée.</h1>
        <p className="lead mt-5 max-w-xl">Vérifiez l’adresse, ou repartez de l’accueil.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button to="/">Retour à l’accueil</Button>
          <Button to="/#services" tone="outline">Voir les services</Button>
        </div>
      </div>
    </section>
  )
}
