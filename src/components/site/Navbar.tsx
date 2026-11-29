"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const left = [
  { href: "/", label: "Home" },
  { href: "/#how", label: "How it works" },
];
const right = [
  { href: "/personal-information", label: "Personal Information" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

/** Centered emblem on a white tab that hangs over the hero, with the links split on either side. */
function Brand({ className = "" }: { className?: string }) {
  return <span className={`flex flex-col items-center text-center ${className}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.png" alt="Arlanda Tours and Travel emblem" width={213} height={268} loading="eager" className="h-11 w-auto object-contain sm:h-14" />
    <span className="mt-1 font-display text-xl font-semibold leading-none tracking-[.06em] text-forest-800 sm:text-2xl">ARLANDA</span>
    <span className="mt-1.5 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[.2em] text-clay-700 sm:text-[9px]"><span className="h-px w-3 bg-clay-500" />Tours &amp; Travel<span className="h-px w-3 bg-clay-500" /></span>
  </span>;
}

export function Navbar() {
  const [open, setOpen] = useState(false); const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));
  const cls = (href: string) => `nav-link flex h-16 items-center justify-center px-4 transition hover:text-clay-600 xl:px-7 ${active(href) ? "text-clay-700" : "text-forest-800"}`;
  const item = (l: { href: string; label: string }) => <li key={l.href} className="border-l border-sand-200 first:border-l-0"><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={cls(l.href)}>{l.label}</Link></li>;
  return <header className="sticky top-0 z-40">
    <nav aria-label="Main" className="relative h-16 border-b border-sand-200 bg-white">
      <div className="mx-auto flex h-full max-w-7xl items-center px-2 sm:px-4">
        <ul className="hidden flex-1 items-center justify-end lg:flex">{left.map(item)}</ul>
        <div aria-hidden className="hidden w-52 shrink-0 lg:block" />
        <ul className="hidden flex-1 items-center justify-start lg:flex">{right.map(item)}</ul>
        <button className="nav-link ml-auto px-3 py-2 text-forest-800 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <Link href="/" aria-label="Arlanda Tours and Travel home" className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-b-md bg-white px-6 pb-3 pt-2 shadow-soft sm:px-8"><Brand /></Link>
    </nav>
    {open && <div id="mobile-menu" className="absolute inset-x-0 top-16 border-b border-sand-200 bg-white px-4 pb-4 pt-12 shadow-soft lg:hidden"><ul className="flex flex-col divide-y divide-sand-200">{[...left, ...right].map(l => <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="nav-link block px-2 py-3.5 text-forest-800">{l.label}</Link></li>)}</ul><Link href="/personal-information" onClick={() => setOpen(false)} className="btn mt-3 w-full bg-clay-400 text-forest-900 hover:bg-clay-300">Share personal information</Link></div>}
  </header>;
}
