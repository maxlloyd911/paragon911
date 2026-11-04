'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { LoopLines } from '@/components/fx/loop-lines'
import { Reveal } from '@/components/fx/reveal'
import { ScrambleText } from '@/components/fx/scramble-text'

const FIELD =
  'peer w-full rounded-2xl border border-white/10 bg-black/40 px-5 pt-7 pb-3 text-white outline-none transition-colors placeholder:text-transparent hover:border-white/20 focus:border-white/60 focus:bg-black/60'
const LABEL =
  'pointer-events-none absolute top-2.5 left-5 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase transition-colors peer-focus:text-white'

export function CustomRequest() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const sent = status === 'success'
  const pending = status === 'sending'

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (formData.message.length < 10) return
    setStatus('sending')

    try {
      const response = await fetch('https://formsubmit.co/ajax/9369f8142a1a3fb7087c60169587c776', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          projectType: formData.projectType,
          message: formData.message,
          _subject: `Paragon Quote - ${formData.name}`,
          _captcha: 'false',
          _template: 'table',
        }),
      })
      let data: { success?: string | boolean }
      try {
        data = await response.json()
      } catch {
        data = { success: response.ok }
      }
      console.log('FormSubmit response:', data)
      if (data.success === 'true' || response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', phone: '', company: '', projectType: '', message: '' })
        return
      }
      throw new Error(`FormSubmit responded ${response.status}`)
    } catch (error) {
      console.error('[CustomRequest]', error)
      setStatus('error')
    }
  }

  return (
    <section
      id="custom-request"
      aria-labelledby="custom-title"
      className="relative overflow-hidden bg-black px-6 py-32 md:px-10"
    >
      <LoopLines className="absolute inset-0 h-full w-full opacity-50" />
      <div
        aria-hidden="true"
        className="animate-spin-slower pointer-events-none absolute top-1/2 -right-[20%] aspect-square w-[min(110vw,900px)] -translate-y-1/2 opacity-[0.06]"
      >
        <Image src="/images/paragon-mark.png" alt="" fill sizes="900px" className="object-contain" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="flex flex-col justify-center">
          <ScrambleText text="(03) Contact" className="font-mono text-[11px] tracking-[0.3em] text-white/50 uppercase" />
          <h2
            id="custom-title"
            className="mt-6 text-5xl leading-[0.95] font-medium tracking-[-0.05em] text-balance text-white md:text-7xl"
          >
            Have a project? <span className="text-outline">Let's talk.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-white/55">
            Tell us what you are planning to build and where you would like our help.
          </p>
          <ul className="mt-10 flex flex-col gap-3 font-mono text-[11px] tracking-[0.2em] text-white/45 uppercase">
            <li className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/30" />
              Direct response
            </li>
            <li className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/30" />
              Project scoping call
            </li>
            <li className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/30" />
              Clear project proposal
            </li>
          </ul>
        </div>

        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_40px_120px_-40px_rgba(255,255,255,0.15)] backdrop-blur-2xl md:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  role="status"
                  initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[460px] flex-col items-center justify-center text-center"
                >
                  <span className="flex size-16 items-center justify-center rounded-full bg-white text-black shadow-[0_0_60px_rgba(255,255,255,0.4)]">
                    <Check aria-hidden="true" className="size-7" strokeWidth={2.5} />
                  </span>
                  <p className="mt-8 text-3xl font-medium tracking-[-0.04em] text-white md:text-4xl">
                    <ScrambleText text="Request sent - check your email inbox" duration={900} />
                  </p>
                  <p className="mt-3 text-white/55">Thanks for reaching out. We have your message.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  method="POST"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
                  className="flex flex-col gap-4"
                >
                  <div className="relative">
                    <input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={FIELD}
                    />
                    <label htmlFor="name" className={LABEL}>
                      Name
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={FIELD}
                    />
                    <label htmlFor="email" className={LABEL}>
                      Email
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+27 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={FIELD}
                    />
                    <label htmlFor="phone" className={LABEL}>
                      Phone Number (optional)
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      placeholder="Company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={FIELD}
                    />
                    <label htmlFor="company" className={LABEL}>
                      Company
                    </label>
                  </div>
                  <div className="relative">
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className={FIELD}
                    >
                      <option value="" disabled>
                        Project type
                      </option>
                      <option value="Starter">Starter</option>
                      <option value="Growth">Growth</option>
                      <option value="Custom">Custom</option>
                    </select>
                    <label htmlFor="projectType" className={LABEL}>
                      Project type
                    </label>
                  </div>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      rows={8}
                      placeholder="What do you need built?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${FIELD} resize-none leading-relaxed`}
                    />
                    <label htmlFor="message" className={LABEL}>
                      What do you need built?
                    </label>
                  </div>
                  <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} />
                  {status === 'error' && (
                    <p role="alert" className="text-sm text-white/80">
                      Failed - check console F12
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={pending}
                    data-cursor-label="Send"
                    className="group relative mt-2 inline-flex h-16 items-center justify-center gap-3 overflow-hidden rounded-full bg-white text-base font-medium tracking-tight text-black transition-colors duration-500 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black focus-visible:outline-none disabled:opacity-70"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full rounded-full bg-black ring-1 ring-white ring-inset transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
                    />
                    <span className="relative">{pending ? 'Sending...' : 'Send Request'}</span>
                    {pending ? (
                      <Loader2 aria-hidden="true" className="relative size-4 animate-spin" />
                    ) : (
                      <ArrowUpRight aria-hidden="true" className="relative size-4" />
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
