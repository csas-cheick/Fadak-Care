import { ChevronRight } from 'lucide-react'
import { useId } from 'react'
import { PhoneLink, SectionTitle } from './ui/bits'
import { Button } from './ui/Button'
import { Reveal } from './ui/Reveal'
import { faqs } from '@/data/content'

/** Accordéon natif : le `name` commun garde une seule réponse ouverte. */
export function FaqList() {
  const name = useId()
  return (
    <div className="space-y-3">
      {faqs.map(([question, answer]) => (
        <details key={question} name={name} className="group">
          <summary className="flex min-h-[60px] list-none items-center justify-between gap-4 rounded-lg border-b-2 border-[#d5ddf0] bg-mist px-6 py-3 font-medium text-navy [&::-webkit-details-marker]:hidden">
            {question}<ChevronRight size={18} className="shrink-0 transition-transform group-open:rotate-90" />
          </summary>
          <p className="mt-1.5 rounded-lg border border-line px-6 py-6 leading-relaxed">{answer}</p>
        </details>
      ))}
    </div>
  )
}

export const Faq = () => (
  <section id="faq" className="section scroll-mt-20">
    <div className="shell grid gap-12 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <SectionTitle text="Les réponses aux questions que l’on nous pose le plus souvent." className="mb-8">Questions fréquentes</SectionTitle>
        <FaqList />
      </div>
      <Reveal from="right" className="relative">
        <img src="/images/phone.webp" alt="Médecin au téléphone" loading="lazy" className="h-[440px] w-full rounded-[30px] object-cover sm:h-[600px]" />
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white p-4 shadow-float">
          <PhoneLink /><Button to='/contact'>Rendez-vous</Button>
        </div>
      </Reveal>
    </div>
  </section>
)
