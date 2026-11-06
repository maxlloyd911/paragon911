'use client'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { type FormEvent } from 'react'
import { LoopLines } from '@/components/fx/loop-lines'
import { Reveal } from '@/components/fx/reveal'
import { ScrambleText } from '@/components/fx/scramble-text'

const FIELD =
  'peer w-full rounded-2xl border border-white/10 bg-black/40 px-5 pt-7 pb-3 text-white outline-none transition-colors placeholder:text-transparent hover:border-white/20 focus:border-white/60 focus:bg-black/60'
const LABEL =
  'pointer-events-none absolute top-2.5 left-5 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase transition-colors peer-focus:text-white'

const WHATSAPP_NUMBER = '27763469894'

export function CustomRequest() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const message = [
      'New project inquiry',
      `Name: ${formData.get('name') ?? ''}`,
      `Phone: ${formData.get('phone') || 'Not provided'}`,
      `Company: ${formData.get('company') || 'Not provided'}`,
      `Project type: ${formData.get('projectType') ?? ''}`,
      '',
      'Project details:',
      `${formData.get('message') ?? ''}`,
    ].join('\n')
    const whatsappUrl = new URL(`https://wa.me/${WHATSAPP_NUMBER}`)
    whatsappUrl.searchParams.set('text', message)

    const whatsappWindow = window.open(whatsappUrl.toString(), '_blank')
    if (whatsappWindow) {
      whatsappWindow.opener = null
    } else {
      window.location.assign(whatsappUrl.toString())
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
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="relative">
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Name"
                  className={FIELD}
                />
                <label htmlFor="name" className={LABEL}>
                  Name
                </label>
              </div>
              <div className="relative">
                <input id="phone" name="phone" type="tel" placeholder="+27 ..." className={FIELD} />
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
                  className={FIELD}
                />
                <label htmlFor="company" className={LABEL}>
                  Company
                </label>
              </div>
              <div className="relative">
                <select id="projectType" name="projectType" required className={FIELD}>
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
                  className={`${FIELD} resize-none leading-relaxed`}
                />
                <label htmlFor="message" className={LABEL}>
                  What do you need built?
                </label>
              </div>
              <button
                type="submit"
                data-cursor-label="Send"
                className="group relative mt-2 inline-flex h-16 items-center justify-center gap-3 overflow-hidden rounded-full bg-white text-base font-medium tracking-tight text-black transition-colors duration-500 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black focus-visible:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full rounded-full bg-black ring-1 ring-white ring-inset transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
                />
                <span className="relative">Send via WhatsApp</span>
                <ArrowUpRight aria-hidden="true" className="relative size-4" />
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.035] text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                Get in contact with me
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
