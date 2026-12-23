import { Reveal } from './ui/Reveal'
import { motto, reasons } from '@/data/home'
import { site } from '@/data/site'

/** Pourquoi FadakCare : la devise en grand à gauche, quatre raisons à droite. */
export const WhyChoose = () => (
  <section className="section bg-navy-soft">
    <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
      <Reveal from="left">
        <h2 className="heading text-white">Pourquoi choisir {site.name} ?</h2>
        <p className="mt-3 max-w-md text-white/75">Notre devise résume ce que nous faisons pour vous, chaque jour.</p>
        <div className="relative mt-8 overflow-hidden rounded-[30px] bg-brand p-7 text-navy sm:p-9">
          <b aria-hidden="true" className="pointer-events-none absolute -right-3 -top-8 select-none text-[150px] font-bold leading-none text-navy/[0.07]">SPP</b>
          <ol className="relative space-y-6">
            {motto.map(({ icon: Icon, verb, text }) => (
              <li key={verb} className="flex items-start gap-4">
                <span className="grid size-[52px] shrink-0 place-items-center rounded-2xl bg-navy text-brand"><Icon size={24} /></span>
                <span>
                  <span className="block text-2xl font-semibold leading-tight sm:text-[28px]">{verb}</span>
                  <span className="mt-0.5 block text-[15px] leading-snug text-navy/80">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2">
        {reasons.map(({ icon: Icon, title, text }, index) => (
          <Reveal key={title} delay={index * 90} className="h-full rounded-[20px] bg-white/[0.07] p-6 text-white/80 sm:p-7">
            <span className="grid size-[50px] place-items-center rounded-full bg-brand text-navy"><Icon size={22} /></span>
            <h3 className="mt-5 text-lg font-medium text-white">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)
