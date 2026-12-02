import Link from "next/link";
import { Compass } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-forest-50 text-forest-700"><Compass className="h-8 w-8" aria-hidden /></span>
        <p className="eyebrow mt-6">Error 404</p>
        <h1 className="mt-3 text-3xl sm:text-5xl">This path is off the map</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-ink-soft">We could not find the page you were looking for. It may have moved, or the address may have a typo.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary rounded-full px-7">Back to home</Link>
          <Link href="/personal-information" className="btn-clay rounded-full px-7">Share your personal information</Link>
        </div>
      </section>
    </SiteShell>
  );
}
