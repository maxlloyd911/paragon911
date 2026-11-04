const RECIPIENT = 'max.llyd911@gmail.com'

export type LetterState = { status: 'idle' | 'success' | 'error'; message?: string }

const clean = (value: FormDataEntryValue | null, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export async function sendLetter(_prev: LetterState, formData: FormData): Promise<LetterState> {
  if (clean(formData.get('_honey'), 200)) return { status: 'success' }

  const name = clean(formData.get('name'), 120)
  const email = clean(formData.get('email'), 200)
  const company = clean(formData.get('company'), 200)
  const projectType = clean(formData.get('projectType'), 40)
  const message = clean(formData.get('message'), 5000)

  if (!name || message.length < 10) return { status: 'error', message: 'Failed, try again' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Failed, try again' }
  if (!['Starter', 'Growth', 'Custom'].includes(projectType)) return { status: 'error', message: 'Failed, try again' }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        company: company || 'Not provided',
        projectType,
        message,
        _subject: `New project inquiry from ${name} — paragon.tech`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
        _honey: clean(formData.get('_honey'), 200),
      }),
    })
    if (!res.ok) throw new Error(`FormSubmit responded ${res.status}`)
    return { status: 'success' }
  } catch (error) {
    console.error('[sendLetter]', error)
    return { status: 'error', message: 'Failed, try again' }
  }
}
