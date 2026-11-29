import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { PhotoGrid } from "@/components/site/PhotoGrid";
import { IMG } from "@/lib/media";

const STEPS = [
  { title: "Fill in your details", text: "Answer the questions about you, your safari and your stay. Skip anything that does not apply." },
  { title: "Send it to our team", text: "Confirm and submit. Your personal information goes straight to the Arlanda admin team." },
  { title: "We look after you", text: "Your details help us personalise your safari and look after you from arrival to departure." },
];
const linkCls = "flex h-11 w-full items-center justify-center gap-2 bg-forest-900/70 px-4 text-[11px] font-semibold uppercase tracking-[.14em] transition hover:bg-forest-900";

export default function Home() {
  return <SiteShell>
    <section aria-label="Welcome" className="relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden bg-forest-900 sm:min-h-[36rem]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG.sunset.src} alt={IMG.sunset.alt} width={IMG.sunset.w} height={IMG.sunset.h} loading="eager" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_60%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-900/55 via-forest-900/25 to-forest-900/70" />
      <div className="mx-auto max-w-4xl px-4 pb-14 pt-28 text-center text-white sm:px-6">
        <p className="font-display text-2xl italic text-clay-200 sm:text-3xl">Thank you for travelling with us</p>
        <h1 className="mt-3 text-3xl font-semibold uppercase leading-tight tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,.45)] sm:text-5xl">Tell us about you and your safari in the heart of East Africa</h1>
        <Link href="/personal-information" className="mt-8 inline-flex min-h-11 items-center justify-center bg-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[.2em] text-forest-800 shadow-soft transition hover:bg-clay-100">Share your personal information</Link>
      </div>
    </section>

    <section aria-label="Quick links" className="bg-forest-700 text-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[.3em]">Your personal information</p>
        <span aria-hidden className="mx-auto mt-3 block h-px w-12 bg-clay-300" />
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
          <li><a href="#how" className={linkCls}>How it works</a></li>
          <li><Link href="/contact" className={linkCls}>Contact us</Link></li>
          <li><Link href="/personal-information" className="flex h-11 w-full items-center justify-center gap-2 bg-clay-400 px-8 text-[11px] font-semibold uppercase tracking-[.16em] text-forest-900 transition hover:bg-clay-300">Personal information</Link></li>
        </ul>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-sand-200"><span>Takes about 10 minutes</span><span aria-hidden className="hidden text-clay-300 sm:inline">·</span><span>Only name and email are required</span></p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="how">
      <div className="max-w-2xl"><p className="eyebrow">How it works</p><h2 id="how" className="mt-2 scroll-mt-24 text-3xl sm:text-4xl">Three simple steps</h2></div>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">{STEPS.map(({ title, text }, n) => <li key={title} className="card relative p-6"><span className="font-display text-4xl font-semibold text-clay-500">{n + 1}</span><h3 className="mt-3 text-lg">{title}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p></li>)}</ol>
      <div className="mt-8"><Link href="/personal-information" className="btn-primary">Open the personal information form</Link></div>
    </section>

    <section className="bg-sand-100" aria-labelledby="moments"><div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
      <p className="eyebrow">My photos</p><h2 id="moments" className="mt-2 scroll-mt-24 text-3xl sm:text-4xl">Moments from East Africa</h2>
      <div className="mt-8"><PhotoGrid /></div>
    </div></section>

    <section className="bg-forest-900 text-white"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div><h2 className="text-3xl">Help us personalise your safari.</h2><p className="mt-3 max-w-2xl text-sand-200">Every submission is read by our team. Thank you for choosing Arlanda Tours and Travel.</p></div>
      <Link href="/personal-information" className="btn bg-clay-400 text-forest-900 hover:bg-clay-300 shrink-0">Share your personal information</Link>
    </div></section>
  </SiteShell>;
}    </div></section>
  </SiteShell>;
}
