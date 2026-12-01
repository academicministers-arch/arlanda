import Link from "next/link";
import { Clock, ShieldCheck, UserCheck } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PhotoGrid } from "@/components/site/PhotoGrid";
import { IMG } from "@/lib/media";

const STEPS = [
  { title: "Fill in your details", text: "Answer the questions about you, your safari and your stay. Skip anything that does not apply." },
  { title: "Send it to our team", text: "Confirm and submit. Your personal information goes straight to the Arlanda admin team." },
  { title: "We look after you", text: "Your details help us personalise your safari and look after you from arrival to departure." },
];
const HIGHLIGHTS = [
  { icon: Clock, title: "About 10 minutes", text: "Take your time. You can go back and change answers." },
  { icon: UserCheck, title: "Only name and email required", text: "Everything else is optional, so share what is relevant." },
  { icon: ShieldCheck, title: "Read by our team only", text: "Your details are used to plan and look after your safari." },
];

export default function Home() {
  return <SiteShell>
    <section aria-label="Welcome" className="relative isolate flex min-h-[32rem] items-center overflow-hidden bg-forest-900 sm:min-h-[40rem]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG.sunset.src} alt={IMG.sunset.alt} width={IMG.sunset.w} height={IMG.sunset.h} loading="eager" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_60%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/85 via-forest-900/55 to-forest-900/15" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-forest-900/60 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-16 sm:px-6">
        <div className="max-w-2xl text-white">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide ring-1 ring-white/25 backdrop-blur"><span aria-hidden className="h-2 w-2 rounded-full bg-clay-400" />Excitement Guaranteed!</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-6xl">Tell us about you and your safari in the heart of East Africa</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">Thank you for travelling with us. Share a few details so we can plan a comfortable, safe and memorable safari for you.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/personal-information" className="btn-clay px-7 py-3 text-base">Share your personal information</Link>
            <a href="#how" className="btn border border-white/40 bg-white/10 px-7 py-3 text-base text-white backdrop-blur hover:bg-white/20">How it works</a>
          </div>
        </div>
      </div>
    </section>

    <section aria-label="Before you start" className="relative z-10 mx-auto -mt-14 max-w-6xl px-4 sm:px-6">
      <ul className="card grid divide-y divide-sand-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-4 p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-700"><Icon className="h-6 w-6" aria-hidden /></span>
            <div><h2 className="text-base">{title}</h2><p className="mt-1 text-sm leading-6 text-ink-soft">{text}</p></div>
          </li>
        ))}
      </ul>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="how">
      <div className="max-w-2xl"><p className="eyebrow">How it works</p><h2 id="how" className="mt-2 scroll-mt-24 text-3xl sm:text-4xl">Three simple steps</h2><p className="mt-3 text-ink-soft">It only takes a few minutes, and you stay in control of what you share.</p></div>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">{STEPS.map(({ title, text }, n) => (
        <li key={title} className="card p-7 transition hover:-translate-y-0.5">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-clay-400 text-lg font-extrabold text-forest-900">{n + 1}</span>
          <h3 className="mt-5 text-lg">{title}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p>
        </li>))}
      </ol>
      <div className="mt-8"><Link href="/personal-information" className="btn-primary">Open the personal information form</Link></div>
    </section>

    <section className="bg-sand-100" aria-labelledby="moments"><div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
      <p className="eyebrow">My photos</p><h2 id="moments" className="mt-2 scroll-mt-24 text-3xl sm:text-4xl">Moments from East Africa</h2>
      <div className="mt-8"><PhotoGrid /></div>
    </div></section>

    <section className="px-4 py-16 sm:px-6"><div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl bg-gradient-to-br from-forest-800 to-forest-600 px-6 py-12 text-white shadow-soft sm:px-12 md:flex-row md:items-center md:justify-between">
      <div><h2 className="text-3xl text-white">Help us personalise your safari.</h2><p className="mt-3 max-w-2xl text-white/80">Every submission is read by our team. Thank you for choosing Arlanda Tours and Travel.</p></div>
      <Link href="/personal-information" className="btn-clay shrink-0 px-7 py-3 text-base">Share your personal information</Link>
    </div></section>
  </SiteShell>;
}
