import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SupportWidget } from "./SupportWidget";
/** Shared public frame. */
export function SiteShell({ children }: { children: React.ReactNode }) { return <><Navbar/><main id="main">{children}</main><Footer/><SupportWidget/></>; }

/** Photo banner at the top of inner pages: title on the left, in the same style as the home page hero. */
export function PageHeader({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: { src: string; alt: string } }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900">
      {image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={image.src} alt="" aria-hidden loading="eager" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_55%]" />}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/95 via-forest-900/85 to-forest-900/55" />
      <div className="mx-auto max-w-7xl px-4 py-14 text-white sm:px-6 sm:py-20">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[.16em] ring-1 ring-white/25 backdrop-blur"><span aria-hidden className="h-2 w-2 rounded-full bg-clay-400" />{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">{intro}</p>}
      </div>
    </section>
  );
}
