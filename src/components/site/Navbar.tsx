"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About us" },
  { href: "/#experiences", label: "Experiences" },
  { href: "/#how", label: "How it works" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];
const CTA = { href: "/personal-information", label: "Personal Information" };

/** Emblem and company name. On the home page the bar is see-through, so the emblem sits on a white chip. */
function Brand({ light }: { light: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className={`rounded-xl transition ${light ? "bg-white p-1.5 shadow-soft" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Arlanda Tours and Travel emblem" width={213} height={268} loading="eager" className="h-10 w-auto object-contain" />
      </span>
      <span className="leading-tight">
        <span className={`block text-xl font-extrabold tracking-tight transition ${light ? "text-white" : "text-forest-800"}`}>Arlanda</span>
        <span className={`mt-0.5 block text-[10px] font-bold uppercase tracking-[.2em] transition ${light ? "text-clay-300" : "text-clay-700"}`}>Tours &amp; Travel</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const clear = home && !scrolled && !open; // see-through over the hero photo
  const active = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));
  const onCta = pathname.startsWith(CTA.href);
  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${clear ? "border-b border-white/10 bg-transparent" : "border-b border-sand-200 bg-white/95 shadow-sm backdrop-blur"}`}>
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" aria-label="Arlanda Tours and Travel home" className="shrink-0 rounded-lg"><Brand light={clear} /></Link>
        <ul className="hidden items-center gap-1 xl:flex">
          {links.map((l) => {
            const on = active(l.href);
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={on ? "page" : undefined}
                  className={`nav-link block rounded-full px-4 py-2 transition ${clear ? (on ? "bg-white/20 text-white" : "text-white/90 hover:bg-white/15 hover:text-white") : (on ? "bg-forest-50 text-forest-700" : "text-ink-soft hover:bg-forest-50 hover:text-forest-700")}`}>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden xl:block"><Link href={CTA.href} aria-current={onCta ? "page" : undefined} className="btn-clay min-h-11 rounded-full px-6">{CTA.label}</Link></div>
        <button className={`grid h-10 w-10 place-items-center rounded-lg border transition xl:hidden ${clear ? "border-white/40 text-white" : "border-sand-200 text-forest-800"}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-sand-200 bg-white px-4 pb-5 pt-2 shadow-soft xl:hidden">
          <ul className="flex flex-col divide-y divide-sand-200">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className={`nav-link block px-2 py-3.5 ${active(l.href) ? "text-forest-700" : "text-ink-soft"}`}>{l.label}</Link></li>
            ))}
          </ul>
          <Link href={CTA.href} onClick={() => setOpen(false)} className="btn-clay mt-3 w-full rounded-full">Share personal information</Link>
        </div>
      )}
    </header>
  );
}
