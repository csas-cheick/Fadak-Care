import { BellRing, CheckCheck, Play, Quote } from 'lucide-react'
import { Carousel } from './ui/Carousel'
import { VideoButton } from './ui/Video'
import { audienceCards, type AudienceCard } from '@/data/home'
import { PhoneMockup } from '@/components/ui/PhoneMockup'

/** Ce que FadakCare apporte à chaque public (contenu du projet, pas des témoignages). */
export const TestimonialCard = ({ item, className = '' }: { item: AudienceCard; className?: string }) => (
  <article className={`grid overflow-hidden rounded-[30px] bg-white sm:grid-cols-[210px_1fr] ${className}`}>
    <div className="bg-mist text-center">
      <div className="relative">
        <div className="relative grid h-60 place-items-center overflow-hidden bg-brand pb-12 text-navy">
          <item.icon aria-hidden="true" className="absolute -right-6 -top-6 size-36 opacity-[0.12]" strokeWidth={1} />
          <span className="grid size-24 place-items-center rounded-full bg-white/45 ring-8 ring-white/20"><item.icon aria-hidden="true" size={46} strokeWidth={1.5} /></span>
        </div>
        <VideoButton className="absolute inset-x-2 bottom-2 flex min-h-11 items-center gap-2 rounded-xl bg-white px-2 text-sm font-medium text-navy">
          <span className="grid size-8 place-items-center rounded-full bg-brand text-navy"><Play size={13} fill="currentColor" /></span>
          Voir la vidéo
        </VideoButton>
      </div>
      <div className="px-3 py-4">
        <p className="text-sm text-brand-ink">Pour les</p>
        <h3 className="text-lg font-semibold leading-snug">{item.name}</h3>
      </div>
    </div>
    <div className="relative p-7 sm:p-8">
      <h3 className="text-xl font-semibold">{item.title}</h3>
      <p className="mt-2 leading-[1.75]">{item.text}</p>
      <Quote className="absolute bottom-4 right-5 size-20 text-navy/[0.06]" strokeWidth={1.2} />
    </div>
  </article>
)

/** Rappel envoyé par le médecin depuis son agenda (exemple, pas un avis). Accroché au bord du téléphone. */
const ReminderCard = ({ className = '' }: { className?: string }) => (
  <div className={`w-[214px] rounded-[18px] bg-white p-4 text-[13px] leading-snug shadow-float ${className}`}>
    <div className="flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-navy"><BellRing size={17} /></span>
      <div className="min-w-0">
        <p className="font-semibold text-navy">Rappel envoyé</p>
        <p className="text-[11px]">à Aïcha M., 8h00</p>
      </div>
    </div>
    <p className="mt-2.5 rounded-xl bg-mist px-3 py-2 text-navy">Pensez à prendre votre tension ce matin et à noter le résultat.</p>
    <p className="mt-2 flex items-center justify-end gap-1 text-[11px] font-medium text-brand-ink"><CheckCheck size={14} />Lu</p>
  </div>
)

export const Testimonials = () => (
  <section className="relative overflow-hidden bg-navy pt-14">
    <div className="shell grid items-center gap-10 lg:grid-cols-2">
      <div className="relative order-2 flex min-h-[560px] items-center justify-center pb-14 lg:order-1 lg:min-h-[640px]">
        {[640, 500].map((size) => (
          <span key={size} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/25" style={{ width: size, height: size }} />
        ))}
        <div className="relative">
          <PhoneMockup screen="agenda" className="ring-2 ring-white/15" />
          <ReminderCard className="absolute -right-[176px] bottom-[18%] hidden sm:block lg:hidden xl:block" />
        </div>
      </div>
      <div className="order-1 min-w-0 lg:order-2 lg:pb-14">
        <h2 className="heading mb-8 text-white">Une plateforme utile à chacun</h2>
        <Carousel label="Pour qui ?" arrow="bg-white/10 text-white hover:bg-brand hover:text-navy">
          {audienceCards.map((item) => <TestimonialCard key={item.name} item={item} className="w-full" />)}
        </Carousel>
      </div>
    </div>
  </section>
)
