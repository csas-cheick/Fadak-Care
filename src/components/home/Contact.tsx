import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from './ui/Button'
import { MapFrame } from '@/components/ui/MapFrame'
import { openHours } from '@/data/home'
import { site } from '@/data/site'

const details = [
  { icon: MapPin, title: 'Adresse', lines: [site.city] },
  { icon: Phone, title: 'Téléphone', lines: [site.phone] },
  { icon: Mail, title: 'E-mail', lines: [site.email] },
  { icon: Clock, title: 'Horaires', lines: openHours.map(([day, time]) => `${day} : ${time}`) },
]

/** Accueil : coordonnées posées sur une grande carte. */
export const ContactMap = () => (
  <section className="relative mb-20 lg:mb-28">
    <MapFrame query={site.mapQuery} className="h-80 w-full lg:absolute lg:inset-0 lg:h-full" />
    <div className="shell pointer-events-none relative lg:py-14">
      <div className="pointer-events-auto mt-6 rounded-[20px] lg:mt-0 bg-navy p-8 text-white/80 sm:p-10 lg:w-[425px]">
        <h2 className="text-[28px] font-semibold text-white">Contactez-nous</h2>
        <p>Nous sommes là pour vous aider</p>
        <ul className="my-8 space-y-6">
          {details.map(({ icon: Icon, title, lines }) => (
            <li key={title} className="flex items-center gap-4">
              <span className="grid size-[50px] shrink-0 place-items-center rounded-full bg-white/10 text-brand"><Icon size={20} /></span>
              <div>
                <h3 className="text-lg font-medium text-white">{title}</h3>
                {lines.map((line) => <p key={line} className="text-[15px]">{line}</p>)}
              </div>
            </li>
          ))}
        </ul>
        <Button to='/contact' className="w-full">Prendre rendez-vous</Button>
      </div>
    </div>
  </section>
)
