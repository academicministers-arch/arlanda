import Link from "next/link";
import { ArrowRight, Binoculars, Bird, Check, Compass, ExternalLink, Eye, Fish, Footprints, Leaf, MapPin, Mountain, TreePine, Users, Waves } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PhotoGrid } from "@/components/site/PhotoGrid";
import { IMG } from "@/lib/media";

/** The activities listed on https://arlandatoursandtravel.com/safari-activities/ (names exactly as published, no prices). */
const ACTIVITIES = [
  { icon: TreePine, title: "Mountain Gorilla Trekking" },
  { icon: Footprints, title: "Chimpanzee Trekking" },
  { icon: Leaf, title: "Golden Monkey Tracking" },
  { icon: Eye, title: "Chimpanzee Habituation Experience" },
  { icon: Binoculars, title: "Wildlife Game Drives" },
  { icon: Mountain, title: "Mountain Climbing" },
  { icon: Bird, title: "Birding Safaris" },
  { icon: Fish, title: "Sport Fishing" },
  { icon: Waves, title: "White Water Rafting" },
];
const STEPS = [
  { title: "Fill in your details", text: "Answer the questions about you, your safari and your stay. Skip anything that does not apply." },
  { title: "Send it to our team", text: "Confirm and submit. Your personal information goes straight to the Arlanda admin team." },
  { title: "We look after you", text: "Your details help us personalise your safari and look after you from arrival to departure." },
];
const INFO = [
  { icon: MapPin, label: "Destinations", value: "Uganda · Rwanda · Kenya" },
  { icon: Compass, label: "Activities", value: "Gorillas, game drives, birding" },
  { icon: Users, label: "Travel style", value: "Private and small-group" },
];

export default function Home() {
  return <SiteShell>
    {/* ---------- Hero: photo, left-aligned headline, overlapping info bar ---------- */}
    <section aria-label="Welcome" className="relative isolate -mt-[4.5rem] flex min-h-[44rem] items-center overflow-hidden bg-forest-900 lg:min-h-[48rem]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG.sunset.src} alt={IMG.sunset.alt} width={IMG.sunset.w} height={IMG.sunset.h} loading="eager" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_60%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/90 via-forest-900/55 to-forest-900/10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-forest-900/70 to-transparent" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-44 pt-40 sm:px-6">
        <div className="max-w-3xl text-white">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide ring-1 ring-white/25 backdrop-blur"><span aria-hidden className="h-2 w-2 rounded-full bg-clay-400" />Excitement Guaranteed!</p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-white sm:text-7xl">Discover East Africa With Our Guide</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/85 sm:text-lg">Arlanda Tours and Travel plans tailor-made wilderness, cultural and wildlife safaris across Uganda, Rwanda and Kenya. Tell us about you, and we will take care of the rest.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#activities" className="btn rounded-full border border-white/70 px-7 py-3 text-base text-white hover:bg-white/15">Explore activities <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/personal-information" className="btn-clay rounded-full px-7 py-3 text-base">Share your personal information</Link>
          </div>
        </div>
      </div>
      <a href="#about" className="absolute right-6 top-1/2 hidden -translate-y-1/2 items-center gap-3 text-[11px] font-semibold uppercase tracking-[.3em] text-white/80 [writing-mode:vertical-rl] hover:text-white xl:flex">Scroll down<span aria-hidden className="h-12 w-px bg-white/50" /></a>
      <a href="#moments" aria-label="See our photos" className="group absolute bottom-28 right-6 hidden w-80 min-[1280px]:right-[calc((100vw-80rem)/2+1.5rem)] overflow-hidden rounded-2xl bg-white shadow-2xl ring-4 ring-white/80 lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.gorillas.src} alt="" aria-hidden loading="eager" className="h-40 w-full object-cover object-[50%_30%] transition duration-500 group-hover:scale-105" />
        <span className="flex items-center justify-between bg-clay-400 px-5 py-3 text-sm font-bold text-forest-900">See our photos <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
      </a>
    </section>

    <section aria-label="Safaris at a glance" className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:px-6">
      <div className="card grid items-center gap-y-2 p-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:pr-4">
        {INFO.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl px-5 py-4 lg:border-r lg:border-sand-200">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700"><Icon className="h-5 w-5" aria-hidden /></span>
            <div><p className="text-xs font-semibold uppercase tracking-wider text-ink-mute">{label}</p><p className="mt-0.5 text-[15px] font-bold text-forest-900">{value}</p></div>
          </div>
        ))}
        <Link href="/personal-information" className="btn-primary m-2 rounded-full px-8 py-3.5">Share your details <ArrowRight className="h-4 w-4" aria-hidden /></Link>
      </div>
    </section>

    {/* ---------- About ---------- */}
    <section id="about" className="scroll-mt-16 mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16" aria-labelledby="about-title">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.valley.src} alt={IMG.valley.alt} width={IMG.valley.w} height={IMG.valley.h} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover object-[50%_50%] shadow-soft" />
        <div className="absolute -bottom-6 right-4 rounded-2xl bg-clay-400 px-6 py-4 text-forest-900 shadow-soft sm:right-8"><p className="text-3xl font-extrabold leading-none">10+</p><p className="mt-1 text-sm font-semibold">years of experience</p></div>
      </div>
      <div>
        <p className="eyebrow">About Arlanda</p>
        <h2 id="about-title" className="mt-3 scroll-mt-24 text-3xl sm:text-5xl">Tailor-made safaris, planned around you</h2>
        <p className="mt-5 text-lg leading-8 text-ink-soft">Arlanda Tours and Travel Ltd is a Kampala-based safari company with over ten years of experience in independent, tailor-made wilderness, cultural and wildlife safaris, with private trips and small-group safaris across Uganda, Rwanda and Kenya.</p>
        <ul className="mt-6 space-y-3">
          {["Private and small-group safaris", "Wilderness, cultural and wildlife experiences", "Your details help us plan a comfortable, safe and memorable trip"].map((t) => (
            <li key={t} className="flex items-start gap-3 text-ink"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-clay-400 text-forest-900"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /></span>{t}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/personal-information" className="btn-primary rounded-full px-7">Share your personal information</Link><Link href="/contact" className="btn-outline rounded-full px-7">Contact us</Link></div>
      </div>
    </section>

    {/* ---------- Activities ---------- */}
    <section id="activities" className="scroll-mt-16 bg-forest-50" aria-labelledby="activities-title"><div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl"><p className="eyebrow">Things to do</p><h2 id="activities-title" className="mt-3 scroll-mt-24 text-3xl sm:text-5xl">Safari activities</h2><p className="mt-4 text-lg leading-8 text-ink-soft">From mountain gorillas to white water rafting, these are the activities Arlanda Tours and Travel offers.</p></div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACTIVITIES.map(({ icon: Icon, title }) => (
          <li key={title} className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-700 text-white"><Icon className="h-6 w-6" aria-hidden /></span><span className="font-bold text-forest-900">{title}</span></li>
        ))}
        <li className="sm:col-span-2 lg:col-span-3"><Link href="/personal-information" className="flex min-h-[4.5rem] items-center justify-between gap-3 rounded-2xl bg-clay-400 px-6 py-4 font-bold text-forest-900 shadow-soft transition hover:bg-clay-300">Tell us which activities interest you <ArrowRight className="h-5 w-5 shrink-0" aria-hidden /></Link></li>
      </ul>
      <p className="mt-6 text-sm text-ink-soft"><a href="https://arlandatoursandtravel.com/safari-activities/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-forest-700 underline-offset-4 hover:underline">See every activity in detail on arlandatoursandtravel.com <ExternalLink className="h-3.5 w-3.5" aria-hidden /><span className="sr-only">(opens in a new tab)</span></a></p>
    </div></section>

    {/* ---------- How it works ---------- */}
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6" aria-labelledby="how">
      <div className="max-w-2xl"><p className="eyebrow">How it works</p><h2 id="how" className="mt-3 scroll-mt-24 text-3xl sm:text-5xl">Three simple steps</h2><p className="mt-4 text-lg text-ink-soft">It only takes a few minutes, and you stay in control of what you share.</p></div>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">{STEPS.map(({ title, text }, n) => (
        <li key={title} className="card p-7 transition hover:-translate-y-0.5">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-clay-400 text-xl font-extrabold text-forest-900">{n + 1}</span>
          <h3 className="mt-5 text-xl">{title}</h3><p className="mt-2 leading-7 text-ink-soft">{text}</p>
        </li>))}
      </ol>
      <p className="mt-6 text-sm text-ink-mute">Takes about 10 minutes. Only your name and email are required.</p>
    </section>

    {/* ---------- Photos ---------- */}
    <section className="bg-sand-100" aria-labelledby="moments"><div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
      <p className="eyebrow">My photos</p><h2 id="moments" className="mt-3 scroll-mt-24 text-3xl sm:text-5xl">Moments from East Africa</h2>
      <div className="mt-10"><PhotoGrid /></div>
    </div></section>

    {/* ---------- Call to action ---------- */}
    <section className="px-4 py-20 sm:px-6"><div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl bg-gradient-to-br from-forest-800 to-forest-600 px-6 py-14 text-white shadow-soft sm:px-14 md:flex-row md:items-center md:justify-between">
      <div><h2 className="text-3xl text-white sm:text-4xl">Help us personalise your safari.</h2><p className="mt-3 max-w-2xl text-lg text-white/80">Every submission is read by our team. Thank you for choosing Arlanda Tours and Travel.</p></div>
      <Link href="/personal-information" className="btn-clay shrink-0 rounded-full px-8 py-3.5 text-base">Share your personal information <ArrowRight className="h-4 w-4" aria-hidden /></Link>
    </div></section>
  </SiteShell>;
}
