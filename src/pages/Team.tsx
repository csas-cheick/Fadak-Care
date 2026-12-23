import { Page } from '@/components/layout/Page'
import { Team } from '@/components/home/Team'

export default function TeamPage() {
  return (
    <Page title="L’équipe" intro="Un médecin fondateur, un médecin assistant et un informaticien, réunis autour d’un même projet.">
      <Team heading={false} />
    </Page>
  )
}
