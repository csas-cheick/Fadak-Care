import { ArrowRight, CalendarDays, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionTitle } from './ui/bits'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { team, type Member } from '@/data/content'

/** La carte active est ouverte ; les autres s'ouvrent au survol ou au clavier. Toutes les cartes ont la même taille. */
export function DoctorCard({ doctor, active = false }: { doctor: Member; active?: boolean }) {
  const onHover = active ? '' : 'lg:opacity-0 group-focus-within:opacity-100 group-hover:opacity-100'
  const profile = `/equipe/${doctor.slug}`
  return (
    <article className="group flex h-full flex-col">
      <div className={`relative z-10 flex flex-1 flex-col overflow-hidden rounded-[25px] border-[5px] transition-colors group-focus-within:border-navy group-focus-within:bg-navy group-hover:border-navy group-hover:bg-navy ${active ? 'border-navy bg-navy' : 'border-mist bg-mist'}`}>
        <div className="relative rounded-[20px] bg-white">
          <img src={doctor.image} alt={doctor.name} loading="lazy" className="h-[330px] w-full object-contain object-bottom pt-5" />
          <Link to='/contact' className={`absolute inset-x-3 bottom-3 flex h-12 items-center justify-center gap-2 rounded-[15px] bg-brand font-medium text-navy transition-opacity hover:bg-brand-dark ${onHover}`}>
            <CalendarDays size={18} />Prendre rendez-vous
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between gap-3 px-4 py-4">
          <div>
            <h3 className={`text-lg font-semibold leading-snug transition-colors group-focus-within:text-white group-hover:text-white ${active ? 'text-white' : ''}`}><Link to={profile}>{doctor.name}</Link></h3>
            <p className={`text-sm transition-colors group-focus-within:text-brand group-hover:text-brand ${active ? 'text-brand' : 'text-brand-ink'}`}>{doctor.role}</p>
          </div>
          <Link to={profile} aria-label={`Profil de ${doctor.name}`} className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors group-hover:bg-white group-hover:text-navy ${active ? 'bg-white text-navy' : 'bg-navy text-white'}`}><ArrowRight size={18} /></Link>
        </div>
      </div>
      <SocialLinks className={`-mt-5 justify-center gap-1 rounded-b-[25px] bg-mist pb-1 pt-6 transition-opacity ${onHover}`} itemClassName="size-10 text-navy" />
    </article>
  )
}

/** Appel aux médecins qui veulent rejoindre le réseau. */
const JoinCard = () => (
  <article className="flex h-full min-h-[420px] flex-col items-start justify-end rounded-[25px] bg-mist p-7 lg:h-[calc(100%-3rem)]">
    <span className="mb-auto grid size-16 place-items-center rounded-2xl bg-white text-brand-ink shadow-card"><UserPlus size={30} /></span>
    <h3 className="mt-8 text-xl font-semibold">Vous êtes médecin ?</h3>
    <p className="mb-6 mt-2 leading-relaxed">Rejoignez le réseau de médecins partenaires de FadakCare et suivez vos patients dans la durée.</p>
    <Button to='/contact' tone="navy">Nous écrire</Button>
  </article>
)

export function Team({ heading = true }: { heading?: boolean }) {
  return (
    <section id="equipe" className="section">
      <div className="shell">
        {heading && <SectionTitle className="mb-10">L’équipe<br />FadakCare</SectionTitle>}
        <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => <Reveal key={member.slug} delay={index * 90} className="h-full"><DoctorCard doctor={member} /></Reveal>)}
          <Reveal delay={270} className="h-full"><JoinCard /></Reveal>
        </div>
      </div>
    </section>
  )
}
