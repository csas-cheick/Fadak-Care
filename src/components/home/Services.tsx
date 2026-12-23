import { CornerLink, SectionTitle } from './ui/bits'
import { Reveal } from './ui/Reveal'
import { services, type Service } from '@/data/content'

function ServiceCard({ service: { slug, name, summary, icon: Icon } }: { service: Service }) {
  return (
    <article className={`group relative h-full overflow-hidden rounded-[25px] p-7 pb-20 text-body transition-colors duration-300 bg-white hover:bg-brand hover:text-navy`}>
      <Icon className="absolute -right-5 -top-5 size-36 opacity-[0.07]" strokeWidth={1} />
      <Icon size={58} strokeWidth={1.2} className="text-navy" />
      <h3 className="mt-7 text-xl font-semibold">{name}</h3>
      <p className="mt-2.5 text-[15px] leading-relaxed">{summary}</p>
      <CornerLink to={`/contact?service=${slug}`} label={`Prendre rendez-vous : ${name}`} cut="var(--color-mist)" />
    </article>
  )
}

export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <section id="services" className="scroll-mt-20 bg-mist py-16 lg:py-24">
      <div className="shell">
        {heading && (
          <SectionTitle className="mb-10">Des soins plus proches,<br />un suivi qui dure</SectionTitle>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 4) * 90}><ServiceCard service={service} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
