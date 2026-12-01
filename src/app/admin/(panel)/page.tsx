import Link from "next/link";
import { count, gte } from "drizzle-orm";
import { AlertTriangle, ArrowUpRight, Clock, Inbox, MessageSquare, TrendingUp } from "lucide-react";
import { db } from "@/lib/db/client";
import { feedback } from "@/lib/db/schema";
import { getAnalytics, MIN_SAMPLE, parseFilters } from "@/lib/analytics";
import { requireAdmin } from "@/lib/auth";
import { fmtDate, pct } from "@/lib/utils";
import { TOPICS } from "@/lib/forms/types";
import { GrainTabs, KindBar, Panel, RatingPie, SentimentPie, Spark, TopicsBar, TrendLine, VolumeBar } from "@/components/admin/Charts";

export const metadata = { title: "Overview" };
type SP = Promise<Record<string, string | string[] | undefined>>;

const bizToday = () => new Date(Date.now() + (Number(process.env.BUSINESS_UTC_OFFSET_HOURS ?? 3) || 0) * 3600_000);
const iso = (d: Date) => d.toISOString().slice(0, 10);
const daysAgo = (n: number) => iso(new Date(bizToday().getTime() - n * 86400_000));

function Stat({ label, value, sub, icon: Icon, tone = "blue", href, low, spark, sparkId }: { label: string; value: React.ReactNode; sub?: string; icon: React.ElementType; tone?: "blue" | "teal" | "pink"; href?: string; low?: boolean; spark?: number[]; sparkId?: string }) {
  const color = { blue: "var(--c-blue)", teal: "var(--c-teal)", pink: "var(--c-pink)" }[tone];
  const body = (
    <div className="card group flex h-full flex-col gap-3 p-5 transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-ink-mute">{label}</p>
          <p className="mt-1.5 text-3xl font-bold tabular-nums text-forest-900">{value}</p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: color }}><Icon className="h-5 w-5" aria-hidden /></span>
      </div>
      {spark && sparkId && <div className="h-12" aria-hidden><Spark values={spark} color={color} id={sparkId} /></div>}
      <p className="mt-auto flex items-center gap-1.5 text-xs text-ink-mute">
        <span>{sub}</span>
        {low && <span className="rounded-full bg-sand-100 px-2 py-0.5 font-semibold text-ink-soft">early data</span>}
        {href && <span className="ml-auto grid h-6 w-6 place-items-center rounded-md bg-sand-100 text-forest-700 transition group-hover:bg-forest-100" aria-hidden><ArrowUpRight className="h-3.5 w-3.5" /></span>}
      </p>
    </div>
  );
  return href ? <Link href={href} className="block h-full">{body}</Link> : body;
}

export default async function Overview({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const sp = await searchParams;
  const f = parseFilters(sp);
  const [a, [{ week }]] = await Promise.all([
    getAnalytics(f),
    db.select({ week: count() }).from(feedback).where(gte(feedback.createdAt, new Date(Date.now() - 7 * 86400_000))),
  ]);
  const qs = new URLSearchParams(Object.entries({ from: f.from, to: f.to, kind: f.kind, topic: f.topic }).filter(([, v]) => v) as [string, string][]).toString();
  const base = `/admin${qs ? `?${qs}` : ""}`;
  const low = a.total < MIN_SAMPLE;
  const lowRated = a.rated < MIN_SAMPLE;
  const preset = (label: string, from?: string) => {
    const p = new URLSearchParams(); if (from) { p.set("from", from); p.set("to", iso(bizToday())); } if (f.kind) p.set("kind", f.kind); if (f.topic) p.set("topic", f.topic);
    const on = from ? f.from === from : !f.from && !f.to;
    return <Link key={label} href={`/admin${p.toString() ? `?${p}` : ""}`} aria-current={on} className={`rounded-lg px-4 py-2 text-xs font-semibold ${on ? "bg-forest-700 text-white shadow-sm" : "bg-white text-ink-soft ring-1 ring-sand-300 hover:bg-sand-100"}`}>{label}</Link>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1>Overview</h1><p className="mt-1 text-sm text-ink-mute">Live figures from your personal information database.</p></div>
        <Link href="/admin/feedback" className="btn btn-primary"><MessageSquare className="h-4 w-4" aria-hidden />All personal information</Link>
      </div>

      <form method="get" className="card flex flex-wrap items-end gap-3 p-4 sm:px-5" aria-label="Filters">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick ranges">{preset("7 days", daysAgo(6))}{preset("30 days", daysAgo(29))}{preset("90 days", daysAgo(89))}{preset("All time")}</div>
        <div><label htmlFor="from" className="label !mb-1 text-xs">From</label><input id="from" name="from" type="date" defaultValue={f.from} className="field !py-2" /></div>
        <div><label htmlFor="to" className="label !mb-1 text-xs">To</label><input id="to" name="to" type="date" defaultValue={f.to} className="field !py-2" /></div>
        <input type="hidden" name="grain" value={f.grain} />
        <button className="btn btn-primary btn-sm">Apply</button>
        {(f.from || f.to || f.kind || f.topic) && <Link href="/admin" className="btn-outline btn-sm">Clear</Link>}
      </form>

      {a.total === 0 ? (
        <div className="card flex flex-col items-center p-14 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-sand-100"><Inbox className="h-6 w-6 text-forest-600" aria-hidden /></span>
          <h2 className="mt-3 text-lg">No personal information to show yet</h2>
          <p className="mt-1 max-w-md text-sm text-ink-soft">{qs ? "Nothing matches these filters. Try widening the date range." : "When guests send their personal information through the website, their responses will appear here."}</p>
        </div>
      ) : low && (
        <p className="flex items-start gap-2 rounded-lg bg-sand-100 px-4 py-3 text-sm text-ink-soft"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-clay-600" aria-hidden />Only {a.total} response{a.total === 1 ? "" : "s"} match these filters. Percentages and averages from so few responses can be misleading, so treat them as early indications.</p>
      )}

      <section aria-label="Key figures" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label="Total submissions" value={a.total} sub="in selected range" icon={MessageSquare} tone="blue" spark={a.series.map((d) => d.count)} sparkId="spTotal" />
        <Stat label="Last 7 days" value={week} sub="new submissions" icon={TrendingUp} tone="teal" />
        <Stat label="Unreviewed" value={a.unreviewed} sub="all time · needs a look" icon={Clock} tone={a.unreviewed ? "pink" : "blue"} href="/admin/feedback?status=unreviewed" />
      </section>

      <div className="grid gap-4">
        <Panel title="Submission volume" subtitle={`Responses per ${a.grain}`} action={<GrainTabs grain={a.grain} base={base} />}><VolumeBar data={a.series} /></Panel>
      </div>

      <section className="card" aria-label="Recent submissions">
        <div className="flex items-center justify-between border-b border-sand-200 px-5 py-3.5"><h2 className="text-[15px] font-semibold text-forest-900">Recent submissions</h2><Link href="/admin/feedback" className="rounded-lg bg-forest-100 px-3 py-1.5 text-xs font-semibold text-forest-700 hover:bg-forest-200">View all</Link></div>
        {a.recent.length === 0 ? <p className="p-6 text-sm text-ink-mute">No submissions yet.</p> : (
          <ul className="divide-y divide-sand-200">
            {a.recent.map((r) => (
              <li key={r.id}><Link href={`/admin/feedback/${r.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-6 py-3.5 text-sm hover:bg-sand-50">
                <span className="font-mono text-xs text-ink-mute">{r.ref}</span>
                <span className="font-medium">{r.name ?? "Anonymous"}</span>
                {r.reviewed === "unreviewed" && <span className="rounded-full bg-clay-50 px-2 py-0.5 text-xs font-medium text-clay-800">Unreviewed</span>}
                {r.resolution === "open" && <span className="rounded-full bg-sand-100 px-2 py-0.5 text-xs font-medium text-ink-soft">Follow-up open</span>}
                <span className="ml-auto text-xs text-ink-mute">{fmtDate(r.created)}</span>
              </Link></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
