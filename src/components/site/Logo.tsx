export function Logo({ className = "h-11 w-auto", compact = false }: { className?: string; compact?: boolean }) {
  if (compact) return <span className="text-sm font-extrabold text-forest-800">Arlanda</span>;
  return <span className="inline-flex items-center gap-3">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.png" alt="Arlanda Tours and Travel" className={`${className} object-contain`} />
    <span className="hidden flex-col leading-tight sm:inline-flex"><span className="text-lg font-bold text-forest-800">Arlanda Tours &amp; Travel</span><span className="mt-1 text-[10px] font-bold uppercase tracking-[.18em] text-clay-700">Excitement Guaranteed</span></span>
  </span>;
}
