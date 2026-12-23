export type FormResult = 'sent' | 'offline' | 'error'

/** Sends a form to VITE_FORM_ENDPOINT. Without an endpoint nothing is sent, and the visitor is told so. */
export async function submitForm(kind: string, data: Record<string, string>): Promise<FormResult> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
  if (!endpoint) return 'offline'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, ...data }),
    })
    return response.ok ? 'sent' : 'error'
  } catch {
    return 'error'
  }
}
