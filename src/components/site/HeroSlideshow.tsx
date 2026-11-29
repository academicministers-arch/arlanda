"use client";
import { useEffect, useState } from "react";

export type HeroSlide = { src: string; alt: string; w: number; h: number; caption: string; position?: string };

const INTERVAL = 6500;

/**
 * Full-bleed hero that cross-fades through photographs. Text passed as children stays on top.
 * Autoplay pauses on hover/focus, can be paused with the button, and is off for people who
 * prefer reduced motion.
 */
export function HeroSlideshow({ slides, children }: { slides: HeroSlide[]; children: React.ReactNode }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const running = !paused && !hold && !reduced && slides.length > 1;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [running, slides.length]);

  return (
    <section aria-label="Welcome" aria-roledescription="carousel" className="relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden bg-forest-900 sm:min-h-[36rem]"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      {slides.map((s, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.src} src={s.src} alt={n === i ? s.alt : ""} aria-hidden={n !== i} width={s.w} height={s.h}
          loading={n < 2 ? "eager" : "lazy"} decoding="async"
          style={{ objectPosition: s.position ?? "50% 55%", transitionProperty: "opacity, transform", transitionDuration: "1400ms, 9000ms" }}
          className={`absolute inset-0 -z-20 h-full w-full object-cover ease-out ${n === i ? "scale-105 opacity-100" : "scale-100 opacity-0"}`} />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-900/55 via-forest-900/25 to-forest-900/70" />

      {children}

      <div className="absolute inset-x-0 bottom-4 flex items-center justify-between gap-4 px-4 sm:bottom-5 sm:px-8">
        <p className="min-w-0 truncate text-[11px] font-semibold uppercase tracking-[.2em] text-white/85" aria-live={running ? "off" : "polite"}>{slides[i].caption}</p>
        <div className="flex shrink-0 items-center gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label="Choose photo">
            {slides.map((s, n) => (
              <button key={s.src} type="button" onClick={() => setI(n)} aria-label={`Show photo ${n + 1} of ${slides.length}: ${s.caption}`} aria-current={n === i}
                className="flex h-6 items-center"><span className={`block h-1 rounded-full transition-all ${n === i ? "w-8 bg-clay-300" : "w-4 bg-white/50 hover:bg-white/80"}`} /></button>
            ))}
          </div>
          {slides.length > 1 && !reduced && <button type="button" onClick={() => setPaused((p) => !p)} className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/85 hover:text-white">{paused ? "Play" : "Pause"}</button>}
        </div>
      </div>
    </section>
  );
}