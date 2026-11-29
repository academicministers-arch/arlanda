export function Logo({ className = "h-11 w-auto", compact = false }: { className?: string; compact?: boolean }) {
  if (compact) return <span className="font-display text-sm font-bold text-forest-800">ARLANDA</span>;
  return <span className="inline-flex items-center gap-3">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.png" alt="Arlanda Tours and Travel" className={`${className} object-contain`} />
    <span className="hidden flex-col leading-tight sm:inline-flex"><span className="font-display text-lg font-semibold text-forest-800">Arlanda Tours &amp; Travel</span><span className="mt-1 text-[10px] uppercase tracking-[.18em] text-clay-700">Excitement Guaranteed</span></span>
  </span>;
}
