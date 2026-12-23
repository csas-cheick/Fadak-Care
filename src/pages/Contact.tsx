import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { WhatsAppIcon } from '@/components/ui/bits'
import { MapFrame, mapLink } from '@/components/ui/MapFrame'
import { RequestForm } from '@/components/ui/RequestForm'
import { services } from '@/data/content'
import { site } from '@/data/site'

const details = [
  { icon: Phone, label: 'Téléphone', value: site.phone, href: site.phoneHref },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Écrire un message', href: site.whatsapp },
  { icon: Mail, label: 'E-mail', value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: 'Ville', value: site.city, href: mapLink(site.mapQuery) },
]

const next = ['Nous vous rappelons pour comprendre votre besoin.', 'Nous fixons ensemble le créneau et le mode de consultation.', 'Vous recevez un rappel avant le rendez-vous.']

/** Contact et prise de rendez-vous : /contact?service=teleconsultation présélectionne le service. */
export default function Contact() {
  const [params] = useSearchParams()
  const service = services.find((item) => item.slug === params.get('service'))?.name
  return (
    <Page title="Contact" intro="Prendre rendez-vous ou poser une question : laissez vos coordonnées, nous vous rappelons rapidement.">
      <div className="section shell grid grid-cols-1 gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <aside className="space-y-10">
          <ul className="border-t border-line">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="border-b border-line">
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-4 py-5 hover:text-brand-ink">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mist text-navy"><Icon size={20} /></span>
                  <span><span className="block text-sm">{label}</span><span className="font-medium text-navy wrap-anywhere">{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-4">
            <Clock size={20} className="mt-1 shrink-0 text-navy" />
            <dl className="flex-1 space-y-1">{site.hours.map(([day, time]) => <div key={day} className="flex justify-between gap-4"><dt>{day}</dt><dd className="font-medium text-navy">{time}</dd></div>)}</dl>
          </div>
          <div className="rounded-[28px] bg-mist p-7">
            <h2 className="text-xl">Après votre demande</h2>
            <ol className="mt-5 space-y-4">
              {next.map((step, index) => (
                <li key={step} className="flex gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-semibold text-white">{index + 1}</span>{step}</li>
              ))}
            </ol>
          </div>
        </aside>
        <RequestForm service={service} />
      </div>
      <MapFrame query={site.mapQuery} className="block h-[420px] w-full" />
    </Page>
  )
}
