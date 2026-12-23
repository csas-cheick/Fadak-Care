import { useId, useState, type FormEvent } from 'react'
import { services } from '@/data/content'
import { site } from '@/data/site'
import { submitForm, type FormResult } from '@/lib/forms'
import { Button } from './Button'

const messages: Record<FormResult, string> = {
  sent: 'Demande envoyée. Nous vous recontactons rapidement.',
  offline: `Les demandes en ligne ne sont pas encore actives : rien n’a été envoyé. Appelez-nous au ${site.phone}.`,
  error: `La demande n’a pas pu être envoyée. Réessayez ou appelez le ${site.phone}.`,
}
const control = 'mt-1.5 w-full rounded-xl border-2 border-line bg-white px-4 py-3 text-navy outline-offset-2 transition-colors hover:border-navy/30 focus-visible:border-brand-ink'

function Field({ label, name, type = 'text', autoComplete, required = true, pattern, title, hint }: { label: string; name: string; type?: string; autoComplete?: string; required?: boolean; pattern?: string; title?: string; hint?: string }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="font-medium text-navy">{label}{!required && <span className="font-normal text-body"> (facultatif)</span>}</label>
      <input id={id} name={name} type={type} autoComplete={autoComplete} required={required} pattern={pattern} title={title} className={control} />
      {hint && <p className="mt-1 text-sm">{hint}</p>}
    </div>
  )
}

/** Demande de rendez-vous (un service choisi) ou simple question. Les champs ont des libellés visibles. */
export function RequestForm({ service }: { service?: string }) {
  const id = useId()
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<FormResult>()
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setBusy(true)
    const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value)]))
    const answer = await submitForm(data.service ? 'appointment' : 'contact', data)
    setBusy(false)
    setResult(answer)
    if (answer === 'sent') form.reset()
  }
  return (
    <form onSubmit={onSubmit} className="grid content-start gap-5 sm:grid-cols-2">
      <Field label="Nom complet" name="name" autoComplete="name" />
      <Field label="Téléphone" name="phone" type="tel" autoComplete="tel" pattern="[+0-9 \(\)\-.]{6,20}" title="Chiffres, espaces et + uniquement" hint="Nous vous rappelons à ce numéro." />
      <Field label="E-mail" name="email" type="email" autoComplete="email" required={false} />
      <div>
        <label htmlFor={`${id}-s`} className="font-medium text-navy">Votre demande</label>
        <select id={`${id}-s`} name="service" defaultValue={service ?? ''} className={control}>
          <option value="">Une question ou une autre demande</option>
          {services.map((item) => <option key={item.slug} value={item.name}>Rendez-vous : {item.name}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-m`} className="font-medium text-navy">Votre besoin ou votre question</label>
        <textarea id={`${id}-m`} name="message" rows={4} required={false} className={`${control} resize-y`} />
      </div>
      <div className="sm:col-span-2">
        <p className="mb-5 rounded-xl bg-mist px-4 py-3 text-sm text-navy">Urgence ? Ne remplissez pas ce formulaire : rendez-vous immédiatement aux urgences les plus proches.</p>
        <Button type="submit" disabled={busy}>Envoyer la demande</Button>
        <p role="status" className={result ? 'mt-5 rounded-xl border-2 border-navy p-4 font-medium text-navy' : ''}>{result && messages[result]}</p>
      </div>
    </form>
  )
}
