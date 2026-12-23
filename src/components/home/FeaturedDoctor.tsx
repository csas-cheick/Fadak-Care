import { Check, Eye, Stethoscope, Target, type LucideIcon } from 'lucide-react'
import { CheckList, SectionTitle } from './ui/bits'
import { Reveal } from './ui/Reveal'
import { commitments } from '@/data/home'

const goals: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Target, title: 'Mission', text: 'Améliorer l’accès aux soins et la continuité du suivi.' },
  { icon: Eye, title: 'Vision 2032', text: 'Devenir une référence nationale en e-santé.' },
]

/** Exemple fictif : quelques mois de suivi avec le même médecin. */
const timeline = [
  { month: 'Janv.', title: 'Check-up santé', note: 'Tension élevée repérée', tag: 'Repéré' },
  { month: 'Févr.', title: 'Téléconsultation', note: 'Traitement mis en place', tag: 'Traité' },
  { month: 'Avril', title: 'Suivi de la tension', note: 'Mesures en baisse', tag: 'En baisse' },
  { month: 'Juin', title: 'Contrôle', note: 'Rappel envoyé la veille', tag: null },
]

/** Carte « médecin référent » : le même médecin, d'une consultation à l'autre. */
const FollowUpCard = () => (
  <div aria-hidden="true" className="relative w-full max-w-[440px] rounded-[25px] bg-white p-6 shadow-float sm:p-7">
    <div className="flex items-center gap-4">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand text-navy ring-4 ring-brand/25"><Stethoscope size={26} /></span>
      <div>
        <p className="text-lg font-semibold leading-tight text-navy">Votre médecin référent</p>
        <p className="text-sm">Suit le dossier d’Aïcha depuis janvier</p>
      </div>
    </div>
    <ol className="relative mt-7 space-y-5 before:absolute before:bottom-3 before:left-[7px] before:top-2 before:border-l-2 before:border-dashed before:border-navy/20">
      {timeline.map((step) => (
        <li key={step.month} className="relative flex items-start gap-4 pl-0">
          <span className={`relative mt-1 size-4 shrink-0 rounded-full border-[3px] ${step.tag ? 'border-brand bg-navy' : 'border-navy/30 bg-white'}`} />
          <span className="w-12 shrink-0 pt-0.5 text-sm font-semibold text-navy">{step.month}</span>
          <span className="min-w-0 flex-1">
            <b className="block font-semibold text-navy">{step.title}</b>
            <span className="text-sm">{step.note}</span>
          </span>
          {step.tag
            ? <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-brand/25 px-2 py-0.5 text-[11px] font-semibold text-brand-ink"><Check size={12} strokeWidth={3} />{step.tag}</span>
            : <span className="mt-0.5 shrink-0 rounded-full border border-dashed border-navy/30 px-2 py-0.5 text-[11px] font-semibold text-navy">À venir</span>}
        </li>
      ))}
    </ol>
  </div>
)

export const FeaturedDoctor = () => (
  <section className="section bg-white">
    <div className="shell grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="relative order-2 flex min-w-0 justify-center rounded-[30px] bg-mist px-4 pb-28 pt-8 sm:px-10 sm:py-16 lg:order-1">
        <FollowUpCard />
        <div className="absolute bottom-6 left-4 rounded-[15px] sm:-bottom-6 bg-navy px-6 py-4 font-semibold leading-snug text-white shadow-float sm:left-8">
          <b className="block text-4xl text-brand">1</b>médecin référent<br />pour vous suivre
        </div>
      </div>
      <Reveal from="right" className="order-1 min-w-0 lg:order-2">
        <SectionTitle>Le médecin de famille, version digitale</SectionTitle>
        <p className="mt-3 leading-relaxed">
          Ce que les patients recherchent avant tout, c’est un <b className="font-semibold text-navy">médecin référent accessible</b>,
          capable d’assurer leur orientation et leur suivi dans la durée. FadakCare ne vend pas une consultation, mais une
          continuité de soins.
        </p>
        <h3 className="mb-6 mt-6 border-b border-dashed border-navy/20 pb-3 text-xl font-semibold text-brand-ink">Nos engagements</h3>
        <CheckList items={commitments} round />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {goals.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 rounded-[15px] bg-mist p-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-dashed border-navy/30 text-navy"><Icon size={26} strokeWidth={1.4} /></span>
              <div><h4 className="font-semibold">{title}</h4><p className="text-sm">{text}</p></div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
)
