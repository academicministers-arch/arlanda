"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#how", label: "How it works" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];
const CTA = { href: "/personal-information", label: "Personal Information" };

/** Emblem with the company name beside it. */
function Brand() {
  return (
    <span className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="Arlanda Tours and Travel emblem" width={213} height={268} loading="eager" className="h-11 w-auto object-contain" />
      <span className="leading-tight">
        <span className="block text-xl font-extrabold tracking-tight text-forest-800">Arlanda</span>
        <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[.2em] text-clay-700">Tours &amp; Travel</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));
  const onCta = pathname.startsWith(CTA.href);
  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-white/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="Arlanda Tours and Travel home" className="shrink-0 rounded-lg"><Brand /></Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={active(l.href) ? "page" : undefined}
                className={`nav-link relative rounded-lg px-4 py-2 transition hover:bg-forest-50 hover:text-forest-700 ${active(l.href) ? "text-forest-700" : "text-ink-soft"}`}>
                {l.label}
                {active(l.href) && <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-clay-400" />}
              </Link>
            </li>
          ))}
          <li className="ml-3"><Link href={CTA.href} aria-current={onCta ? "page" : undefined} className="btn-clay min-h-10 px-5">{CTA.label}</Link></li>
        </ul>
        <button className="grid h-10 w-10 place-items-center rounded-lg border border-sand-200 text-forest-800 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-sand-200 bg-white px-4 pb-5 pt-2 shadow-soft lg:hidden">
          <ul className="flex flex-col divide-y divide-sand-200">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className={`nav-link block px-2 py-3.5 ${active(l.href) ? "text-forest-700" : "text-ink-soft"}`}>{l.label}</Link></li>
            ))}
          </ul>
          <Link href={CTA.href} onClick={() => setOpen(false)} className="btn-clay mt-3 w-full">Share personal information</Link>
        </div>
      )}
    </header>
  );
}
