import { WhatsAppIcon } from '@/components/ui/bits'
import { Button } from '@/components/ui/Button'
import { Orbit } from '@/components/ui/Orbit'
import { PhoneMockup } from '@/components/ui/PhoneMockup'
import { site } from '@/data/site'

/** L'orbite du logo passe derrière puis devant le téléphone, comme autour de la croix du logo. */
export const Hero = () => (
  <section className="relative overflow-hidden bg-navy text-white">
    <div className="shell grid items-center gap-14 py-16 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.1fr_1fr] lg:py-20">
      <div>
        <h1 className="display text-white">Un médecin qui vous suit, même à distance.</h1>
        <p className="lead mt-6 max-w-xl text-white/80">
          Téléconsultation, suivi des maladies chroniques et orientation médicale, depuis votre téléphone. À Niamey
          d’abord, puis dans tout le Niger.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button to="/contact">Prendre rendez-vous</Button>
          <Button href={site.whatsapp} tone="light" icon={<WhatsAppIcon />}>Écrire sur WhatsApp</Button>
        </div>
        <p className="mt-6 text-white/70">Ou appelez le <a href={site.phoneHref} className="font-medium whitespace-nowrap text-white underline decoration-brand decoration-2 underline-offset-4">{site.phone}</a></p>
      </div>
      <div className="relative mx-auto grid w-full max-w-[540px] place-items-center py-6">
        <Orbit className="absolute w-[135%] max-w-none translate-y-[14%] text-white/15" width={3} />
        <PhoneMockup className="relative" />
        <Orbit half="front" draw className="absolute w-[135%] max-w-none translate-y-[14%] text-brand" width={7} />
      </div>
    </div>
  </section>
)
