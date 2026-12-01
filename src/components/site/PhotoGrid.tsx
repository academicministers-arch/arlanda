import { MOMENTS } from "@/lib/media";

/* eslint-disable @next/next/no-img-element */
/**
 * Photo layout on the landing page. The first photo is shown wide (landscape) and the second beside it.
 * Extra photos added to MOMENTS in src/lib/media.ts continue in a row underneath.
 * The bottom margin leaves open space under the first two photos.
 */
export function PhotoGrid() {
  const [first, second, ...rest] = MOMENTS;
  const frame = "group relative overflow-hidden rounded-2xl bg-forest-800 shadow-soft";
  const cap = "absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/90 to-transparent p-4 pt-12 text-sm font-semibold text-white";
  return (
    <div className="mb-16 sm:mb-24">
      <ul className="grid gap-3 sm:gap-4 md:grid-cols-5">
        {first && (
          <li className={`${frame} md:col-span-3 md:h-[26rem]`}>
            <img src={first.img.src} alt={first.img.alt} loading="lazy" decoding="async" style={{ objectPosition: first.position ?? "50% 50%" }} className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105 md:aspect-auto md:h-full" />
            <span className={cap}>{first.title}</span>
          </li>
        )}
        {second && (
          <li className={`${frame} md:col-span-2 md:h-[26rem]`}>
            <img src={second.img.src} alt={second.img.alt} width={second.img.w} height={second.img.h} loading="lazy" decoding="async" style={{ objectPosition: second.position ?? "50% 30%" }} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105 md:aspect-auto md:h-full" />
            <span className={cap}>{second.title}</span>
          </li>
        )}
      </ul>
      {rest.length > 0 && (
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {rest.map((m) => (
            <li key={m.title} className={frame}>
              <img src={m.img.src} alt={m.img.alt} loading="lazy" decoding="async" style={{ objectPosition: m.position ?? "50% 50%" }} className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className={cap}>{m.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
