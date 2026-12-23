import { Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/bits'
import { Button } from '@/components/ui/Button'
import { Orbit } from '@/components/ui/Orbit'
import { site } from '@/data/site'

export const CtaBand = ({ title = 'Besoin d’un médecin ? Parlons-en.' }: { title?: string }) => (
  <section className="relative overflow-hidden bg-brand">
    <Orbit className="absolute -right-24 top-1/2 w-[560px] -translate-y-1/2 text-navy/15 max-md:hidden" width={4} />
    <div className="shell relative py-16 lg:py-20">
      <h2 className="heading max-w-xl">{title}</h2>
      <p className="lead mt-4 max-w-xl text-navy">Demandez un rendez-vous en ligne, écrivez-nous sur WhatsApp ou appelez-nous.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/contact" tone="navy">Prendre rendez-vous</Button>
        <Button href={site.whatsapp} tone="outline" icon={<WhatsAppIcon />} className="border-navy/30">WhatsApp</Button>
        <Button href={site.phoneHref} tone="outline" icon={<Phone size={18} />} className="border-navy/30">{site.phone}</Button>
      </div>
    </div>
  </section>
)
