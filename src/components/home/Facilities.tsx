import { Camera, Clock, Mic, PhoneOff, Stethoscope, User } from 'lucide-react'
import { CheckList, Dna, PhoneLink, SectionTitle } from './ui/bits'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { openHours, strengths } from '@/data/home'

/** Écran d'appel vidéo dessiné en HTML : illustre la téléconsultation sans photo de personne. */
const VideoCallCard = () => (
  <div aria-hidden="true" className="absolute -left-2 top-12 hidden items-center rounded-[25px] bg-navy sm:flex">
    <span className="vertical px-2 text-sm font-semibold text-white">TÉLÉCONSULTATION</span>
    <div className="relative rounded-[25px] border-[6px] border-white">
      <div className="relative flex h-56 w-40 flex-col overflow-hidden rounded-[19px] bg-linear-to-b from-navy-soft to-navy p-2.5 text-white">
        <span className="flex items-center gap-1.5 self-start rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium">
          <span className="size-1.5 rounded-full bg-[#f0435c] motion-safe:animate-pulse" />En direct 12:45
        </span>
        <span className="absolute right-2.5 top-9 grid h-[52px] w-10 place-items-center rounded-lg border border-white/25 bg-white/10">
          <User size={16} className="text-white/80" /><span className="-mt-2 text-[8px] text-white/70">Vous</span>
        </span>
        <div className="mt-auto flex flex-col items-center pb-11 text-center">
          <span className="grid size-[58px] place-items-center rounded-full bg-brand text-navy ring-4 ring-brand/25"><Stethoscope size={28} strokeWidth={1.8} /></span>
          <b className="mt-2 text-[12px] font-semibold leading-tight">Votre médecin</b>
          <span className="text-[10px] text-white/60">Médecin référent</span>
          <span className="mt-1.5 flex h-3 items-end gap-[3px]">
            {[5, 9, 12, 7, 10, 4].map((h, i) => <span key={i} className="w-[3px] rounded-full bg-brand" style={{ height: h }} />)}
          </span>
        </div>
        <span className="absolute inset-x-2 bottom-2.5 flex items-center justify-center gap-3 rounded-full bg-white/10 py-1.5">
          <Camera size={16} />
          <span className="rounded-full bg-[#f0435c] p-1.5"><PhoneOff size={14} /></span>
          <Mic size={16} />
        </span>
      </div>
    </div>
  </div>
)

const HoursCard = () => (
  <div className="absolute bottom-0 right-0 w-64 rounded-[30px] bg-brand p-7 text-navy">
    <span className="absolute -right-3 -top-7 grid size-[72px] place-items-center rounded-full border-4 border-white bg-navy text-white"><Clock size={34} strokeWidth={1.4} /></span>
    <h3 className="mb-4 text-lg font-semibold">Horaires</h3>
    <dl className="space-y-3 text-sm">
      {openHours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd className="font-semibold">{time}</dd></div>)}
    </dl>
  </div>
)

export function Facilities() {
  return (
    <section className="section relative overflow-hidden">
      <Dna className="-right-40 bottom-0 w-[800px] -rotate-[35deg] opacity-[0.08]" />
      <div className="shell relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal from="left" className="relative pb-10 sm:pr-16">
          <div className="grid h-[420px] w-full max-w-[550px] place-items-center rounded-[30px] bg-mist sm:h-[600px]">
            <img src="/images/logo-mark-large.webp" alt="Symbole FadakCare" width={900} height={806} loading="lazy" className="w-[58%] -translate-y-[34%] sm:w-[70%] sm:translate-x-[6%] sm:-translate-y-[4%]" />
          </div>
          <VideoCallCard />
          <HoursCard />
        </Reveal>
        <Reveal from="right">
          <SectionTitle>Un suivi médical continu, pensé pour le Niger</SectionTitle>
          <p className="mb-8 mt-3 leading-[1.8]">
            Au Niger, les spécialistes sont rares hors des grandes villes et le suivi des maladies chroniques s’interrompt
            souvent. FadakCare relie patients et médecins pour assurer un suivi dans la durée : moins de déplacements, moins
            de complications évitables, et un médecin référent qui connaît votre histoire.
          </p>
          <CheckList items={strengths} />
          <div className="mt-9 flex flex-wrap items-center gap-8">
            <Button to='/contact' tone="navy">Prendre rendez-vous</Button>
            <PhoneLink />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
