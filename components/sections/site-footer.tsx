import Image from 'next/image'

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-black px-6 pt-16 pb-8 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image src="/images/paragon-mark-sm.png" alt="" width={48} height={48} className="animate-spin-slow size-12" />
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-white uppercase">Paragon Tech</p>
            <p className="mt-1.5 text-sm text-white/50">Building the infinite loop.</p>
          </div>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="mx-auto mt-20 max-w-7xl text-center text-[22vw] leading-[0.8] font-semibold tracking-[-0.07em] text-white/[0.06] select-none"
      >
        paragon
      </p>
      <div className="mx-auto mt-8 flex max-w-7xl justify-between font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
        <span>{'\u00A9 2026 paragon.tech'}</span>
        <a href="#top" className="hover:text-white">
          Back to start {'\u21BA'}
        </a>
      </div>
    </footer>
  )
}
