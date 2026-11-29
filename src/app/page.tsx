import Link from "next/link";
import { ArrowRight, ClipboardList, Clock, HeartHandshake, Send, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { IMG, MOMENTS } from "@/lib/media";

/* eslint-disable @next/next/no-img-element */
const Img = ({ i, className = "" }: { i: { src: string; alt: string; w: number; h: number }; className?: string }) => <img src={i.src} alt={i.alt} width={i.w} height={i.h} loading="lazy" decoding="async" className={`bg-forest-800 object-cover ${className}`} />;

const STEPS = [
  { icon: ClipboardList, title: "Fill in the form", text: "Answer the questions about you, your safari and your stay. Skip anything that does not apply." },
  { icon: Send, title: "Send it to our team", text: "Confirm and submit. Your feedback goes straight to the Arlanda admin team." },
  { icon: HeartHandshake, title: "We read every response", text: "Your comments help us look after our guests and improve every safari." },
];

export default function Home() {
  return <SiteShell>
    <section className="relative overflow-hidden bg-gradient-to-br from-[#12244a] via-[#1c3464] to-[#2b4f96] text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border-[48px] border-white/[.04]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.22em] text-clay-200">Guest feedback</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] sm:text-6xl">How was your safari with Arlanda?</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Thank you for travelling with us. Take a few minutes to fill in our form and send your feedback to the Arlanda Tours and Travel team.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/feedback" className="btn bg-clay-400 text-forest-900 hover:bg-clay-300">Send your feedback <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="btn border border-white/40 text-white hover:bg-white/10">Contact us</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-100">
            <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-clay-300" /> Takes about 10 minutes</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-clay-300" /> Only name and email are required</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Safari photographs">
          <Img i={IMG.sunrise} className="row-span-2 h-full min-h-[22rem] w-full rounded-2xl object-[50%_60%] shadow-soft ring-1 ring-white/15" />
          <Img i={IMG.gorillas} className="aspect-[4/3] w-full rounded-2xl shadow-soft ring-1 ring-white/15" />
          <Img i={IMG.lions} className="aspect-[4/3] w-full rounded-2xl shadow-soft ring-1 ring-white/15" />
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20" aria-labelledby="how">
      <div className="max-w-2xl"><p className="eyebrow">How it works</p><h2 id="how" className="mt-2 text-3xl sm:text-4xl">Three simple steps</h2></div>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">{STEPS.map(({ icon: Icon, title, text }, n) => <li key={title} className="card relative p-6"><span className="absolute right-5 top-4 font-display text-4xl font-semibold text-sand-200">{n + 1}</span><span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-50 text-forest-700"><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-lg">{title}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{text}</p></li>)}</ol>
      <div className="mt-8"><Link href="/feedback" className="btn-primary">Open the feedback form <ArrowRight className="h-4 w-4" /></Link></div>
    </section>

    <section className="bg-sand-100" aria-labelledby="moments"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Moments from East Africa</p><h2 id="moments" className="mt-2 text-3xl sm:text-4xl">Memories worth sharing</h2>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {MOMENTS.slice(0, 4).map((m) => <li key={m.title} className="group relative overflow-hidden rounded-2xl shadow-soft"><Img i={m.img} className="aspect-[4/5] w-full transition duration-500 group-hover:scale-105" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/90 to-transparent p-4 pt-12 text-sm font-semibold text-white">{m.title}</span></li>)}
      </ul>
      <ul className="mt-3 grid grid-cols-3 gap-3 sm:mt-4 sm:gap-4">
        {MOMENTS.slice(4).map((m) => <li key={m.title} className="group relative overflow-hidden rounded-2xl shadow-soft"><Img i={m.img} className="aspect-[3/4] w-full object-[50%_40%] transition duration-500 group-hover:scale-105 sm:aspect-[4/5]" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/90 to-transparent p-3 pt-10 text-xs font-semibold text-white sm:p-4 sm:text-sm">{m.title}</span></li>)}
      </ul>
    </div></section>

    <section className="bg-forest-900 text-white"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div><h2 className="text-3xl">Your feedback helps us improve.</h2><p className="mt-3 max-w-2xl text-blue-100">Every response is read by our team. Thank you for choosing Arlanda Tours and Travel.</p></div>
      <Link href="/feedback" className="btn bg-clay-400 text-forest-900 hover:bg-clay-300 shrink-0">Send your feedback <ArrowRight className="h-4 w-4" /></Link>
    </div></section>
  </SiteShell>;
}
