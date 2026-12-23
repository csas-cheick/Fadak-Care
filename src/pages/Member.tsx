import { Link, useParams } from 'react-router-dom'
import { Page } from '@/components/layout/Page'
import { CtaBand } from '@/components/sections/CtaBand'
import { team } from '@/data/content'
import { site } from '@/data/site'
import NotFound from './NotFound'

export default function Member() {
  const { slug } = useParams()
  const member = team.find((item) => item.slug === slug)
  if (!member) return <NotFound />
  const facts = [['Fonction', member.role], ['Parcours', member.detail], ['Lieu', site.city]]
  return (
    <Page title={member.name} intro={member.role} trail={[{ label: 'L’équipe', to: '/equipe' }]}>
      <div className="section shell grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-20">
        <div className="overflow-hidden rounded-[32px] bg-mist">
          <img src={member.image} alt={member.name} className="h-[460px] w-full object-contain object-bottom pt-8" />
        </div>
        <article className="max-w-2xl">
          <p className="lead text-navy">{member.bio}</p>
          <dl className="mt-10 border-t border-line">
            {facts.map(([term, text]) => <div key={term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[160px_1fr]"><dt className="font-medium text-navy">{term}</dt><dd>{text}</dd></div>)}
          </dl>
          <h2 className="mt-12 text-xl">Le reste de l’équipe</h2>
          <ul className="mt-4 space-y-2">
            {team.filter((other) => other !== member).map((other) => (
              <li key={other.slug}><Link to={`/equipe/${other.slug}`} className="font-medium text-navy underline decoration-brand decoration-2 underline-offset-4">{other.name}</Link>, {other.role.toLowerCase()}</li>
            ))}
          </ul>
        </article>
      </div>
      <CtaBand />
    </Page>
  )
}
