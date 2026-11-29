import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { HeroSlideshow, type HeroSlide } from "@/components/site/HeroSlideshow";
import { IMG, MOMENTS } from "@/lib/media";

/* eslint-disable @next/next/no-img-element */
const Img = ({ i, className = "" }: { i: { src: string; alt: string; w: number; h: number }; className?: string }) => <img src={i.src} alt={i.alt} width={i.w} height={i.h} loading="lazy" decoding="async" className={`bg-forest-800 object-cover ${className}`} />;

const HERO_SLIDES: HeroSlide[] = [
  { ...IMG.waterhole, caption: "Savanna waterholes", position: "50% 60%" },
  { ...IMG.sunrise, caption: "Golden sunrises", position: "50% 55%" },
  { ...IMG.lions, caption: "Game drives", position: "50% 55%" },
  { ...IMG.kilimanjaro, caption: "Mountain views", position: "50% 35%" },
  { ...IMG.gorillas, caption: "Gorilla trekking", position: "50% 40%" },
  { ...IMG.giraffe, caption: "Wide open plains", position: "50% 35%" },
];

const STEPS = [
  { title: "Fill in the form", text: "Answer the questions about you, your safari and your stay. Skip anything that does not apply." },
  { title: "Send it to our team", text: "Confirm and submit. Your feedback goes straight to the Arlanda admin team." },
  { title: "We read every response", text: "Your comments help us look after our guests and improve every safari." },
];

export default function Home() {
  return <SiteShell>
    <HeroSlideshow slides={HERO_SLIDES}>
      <div className="mx-auto max-w-4xl px-4 pb-14 pt-28 text-center text-white sm:px-6">
        <p className="font-display text-2xl italic text-clay-200 sm:text-3xl">Thank you for travelling with us</p>
        <h1 className="mt-3 text-3xl font-semibold uppercase leading-tight tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,.45)] sm:text-5xl">How was your safari in the heart of East Africa?</h1>
        <Link href="/feedback" className="mt-8 inline-flex min-h-11 items-center justify-center bg-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[.2em] text-forest-800 shadow-soft transition hover:bg-clay-100">Share your feedback</Link>
      </div>
    </HeroSlideshow>

    <section aria-label="Quick links" className="bg-forest-700 text-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[.3em]">Share your experience</p>
        <span aria-hidden className="mx-auto mt-3 block h-px w-12 bg-clay-300" />
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <li><a href="#how" className="flex h-11 w-full items-center justify-center gap-2 bg-forest-900/70 px-4 text-[11px] font-semibold uppercase tracking-[.14em] transition hover:bg-forest-900">How it works</a></li>
          <li><a href="#moments" className="flex h-11 w-full items-center justify-center gap-2 bg-forest-900/70 px-4 text-[11px] font-semibold uppercase tracking-[.14em] transition hover:bg-forest-900">Photo gallery</a></li>
          <li><Link href="/contact" className="flex h-11 w-full items-center justify-center gap-2 bg-forest-900/70 px-4 text-[11px] font-semibold uppercase tracking-[.14em] transition hover:bg-forest-900">Contact us</Link></li>
          <li><Link href="/feedback" className="flex h-11 w-full items-center justify-center gap-2 bg-clay-400 px-8 text-[11px] font-semibold uppercase tracking-[.16em] text-forest-900 transition hover:bg-clay-300">Send feedback</Link></li>
        </ul>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-sand-200"><span>Takes about 10 minutes</span><span aria-hidden className="hidden text-clay-300 sm:inline">·</span><span>Only name and email are required</span></p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="how">
      <div className="max-w-2xl"><p className="eyebrow">How it works</p><h2 id="how" className="mt-2 scroll-mt-24 text-3xl sm:text-4xl">Three simple steps</h2></div>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">{STEPS.map(({ title, text }, n) => <li key={title} className="card relative p-6"><span className="font-display text-4xl font-semibold text-clay-500">{n + 1}</span><h3 className="mt-3 text-lg">{title}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p></li>)}</ol>
      <div className="mt-8"><Link href="/feedback" className="btn-primary">Open the feedback form</Link></div>
    </section>

    <section className="bg-sand-100" aria-labelledby="moments"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Moments from East Africa</p><h2 id="moments" className="mt-2 scroll-mt-24 text-3xl sm:text-4xl">Memories worth sharing</h2>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {MOMENTS.slice(0, 4).map((m) => <li key={m.title} className="group relative overflow-hidden rounded-2xl shadow-soft"><Img i={m.img} className="aspect-[4/5] w-full transition duration-500 group-hover:scale-105" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/90 to-transparent p-4 pt-12 text-sm font-semibold text-white">{m.title}</span></li>)}
      </ul>
      <ul className="mt-3 grid grid-cols-3 gap-3 sm:mt-4 sm:gap-4">
        {MOMENTS.slice(4).map((m) => <li key={m.title} className="group relative overflow-hidden rounded-2xl shadow-soft"><Img i={m.img} className="aspect-[3/4] w-full object-[50%_40%] transition duration-500 group-hover:scale-105 sm:aspect-[4/5]" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/90 to-transparent p-3 pt-10 text-xs font-semibold text-white sm:p-4 sm:text-sm">{m.title}</span></li>)}
      </ul>
    </div></section>

    <section className="bg-forest-900 text-white"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div><h2 className="text-3xl">Your feedback helps us improve.</h2><p className="mt-3 max-w-2xl text-sand-200">Every response is read by our team. Thank you for choosing Arlanda Tours and Travel.</p></div>
      <Link href="/feedback" className="btn bg-clay-400 text-forest-900 hover:bg-clay-300 shrink-0">Send your feedback</Link>
    </div></section>
  </SiteShell>;
}