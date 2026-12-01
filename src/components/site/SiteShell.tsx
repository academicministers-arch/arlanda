import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SupportWidget } from "./SupportWidget";
/** Shared public frame. */
export function SiteShell({ children }: { children: React.ReactNode }) { return <><Navbar/><main id="main">{children}</main><Footer/><SupportWidget/></>; }
export function PageHeader({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: { src: string; alt: string } }) {
 return <section className="border-b border-sand-200 bg-gradient-to-b from-forest-50 to-sand-50"><div className="mx-auto flex max-w-7xl items-center justify-between gap-10 px-4 py-12 sm:px-6 sm:py-14"><div><p className="eyebrow">{eyebrow}</p><h1 className="mt-2 max-w-3xl text-3xl font-extrabold sm:text-5xl">{title}</h1>{intro&&<p className="mt-4 max-w-2xl leading-7 text-ink-soft">{intro}</p>}</div>{image&&/* eslint-disable-next-line @next/next/no-img-element */<img src={image.src} alt={image.alt} loading="eager" className="hidden h-44 w-72 shrink-0 rounded-2xl object-cover object-[50%_55%] shadow-soft ring-1 ring-sand-200 lg:block"/>}</div></section>;
}
