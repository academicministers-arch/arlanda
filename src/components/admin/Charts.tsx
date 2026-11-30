"use client";
import Link from "next/link";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Analytics } from "@/lib/analytics";

const C = { forest: "#6b4e3f", forestLight: "#c2a88e", clay: "#d9a22a", clayDark: "#b5533c", neutral: "#cbb9a3", grid: "#efe6db", text: "#7a685c" };
const RATING_COLORS = ["#b5533c", "#d98f4e", "#cbb9a3", "#e0b04a", "#6b4e3f"];
const tip = { contentStyle: { borderRadius: 16, border: "1px solid #eadfd2", background: "#fff", color: "#33251e", boxShadow: "0 12px 28px -12px rgba(51,37,30,.3)", fontSize: 12 }, labelStyle: { color: "#33251e", fontWeight: 600 }, itemStyle: { color: "#54443b" } };
const axis = { stroke: C.text, fontSize: 12, tickLine: false, axisLine: false } as const;

function Empty({ text = "No feedback matches these filters yet." }: { text?: string }) {
  return <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-sand-300 bg-sand-50 px-4 text-center text-sm text-ink-mute">{text}</div>;
}

export function Panel({ title, subtitle, children, action, height = 280 }: { title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode; height?: number }) {
  return (
    <section className="card p-6" aria-label={title}>
      <div className="mb-3 flex items-start justify-between gap-3"><div><h3 className="text-base font-bold text-forest-900">{title}</h3>{subtitle && <p className="text-xs text-ink-mute">{subtitle}</p>}</div>{action}</div>
      <div style={{ height }}>{children}</div>
    </section>
  );
}

export function RatingPie({ data }: { data: Analytics["distribution"] }) {
  const total = data.reduce((a, b) => a + b.count, 0);
  if (!total) return <Empty />;
  const rows = data.map((d) => ({ name: `${d.rating} star${d.rating > 1 ? "s" : ""}`, value: d.count, rating: d.rating })).filter((d) => d.value > 0);
  return (
    <ResponsiveContainer width="100%" height="100%"><PieChart>
      <Pie data={rows} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={3} cornerRadius={6} stroke="none" label={{ fill: "#46342b", fontSize: 12, fontWeight: 600 }}>{rows.map((r) => <Cell key={r.rating} fill={RATING_COLORS[r.rating - 1]} />)}</Pie>
      <Tooltip {...tip} formatter={(v, n) => [`${Number(v)} (${Math.round((Number(v) / total) * 100)}%)`, String(n)]} /><Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "#54443b" }} />
    </PieChart></ResponsiveContainer>
  );
}

export function SentimentPie({ data }: { data: Analytics["sentiment"] }) {
  const rows = [{ name: "Positive", value: data.positive, fill: C.forest }, { name: "Neutral", value: data.neutral, fill: C.neutral }, { name: "Negative", value: data.negative, fill: C.clayDark }].filter((r) => r.value > 0);
  const total = rows.reduce((a, b) => a + b.value, 0);
  if (!total) return <Empty />;
  return (
    <ResponsiveContainer width="100%" height="100%"><PieChart>
      <Pie data={rows} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={3} cornerRadius={6} stroke="none" label={{ fill: "#46342b", fontSize: 12, fontWeight: 600 }}>{rows.map((r) => <Cell key={r.name} fill={r.fill} />)}</Pie>
      <Tooltip {...tip} formatter={(v, n) => [`${Number(v)} (${Math.round((Number(v) / total) * 100)}%)`, String(n)]} /><Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: "#54443b" }} />
    </PieChart></ResponsiveContainer>
  );
}

export function KindBar({ data }: { data: Analytics["kindCompare"] }) {
  if (!data.some((d) => d.count)) return <Empty />;
  const rows = data.map((d) => ({ name: d.kind === "accommodation" ? "Accommodation" : "Restaurant", avg: d.avg ?? 0, count: d.count }));
  return (
    <ResponsiveContainer width="100%" height="100%"><BarChart data={rows} margin={{ top: 16, right: 8, left: -16, bottom: 0 }}>
      <CartesianGrid stroke={C.grid} strokeDasharray="4 4" vertical={false} /><XAxis dataKey="name" {...axis} /><YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} {...axis} />
      <Tooltip {...tip} formatter={(v, _n, p) => [`${v} / 5 from ${p.payload.count} response${p.payload.count === 1 ? "" : "s"}`, "Average rating"]} cursor={{ fill: "#f6efe6" }} />
      <Bar dataKey="avg" name="Average rating" radius={[14, 14, 0, 0]} maxBarSize={72} label={{ position: "top", fontSize: 12, fill: C.text }}>
        {rows.map((r) => <Cell key={r.name} fill={r.name === "Accommodation" ? C.forest : C.clay} />)}
      </Bar>
    </BarChart></ResponsiveContainer>
  );
}

export function TrendLine({ data, grain }: { data: Analytics["series"]; grain: string }) {
  const pts = data.filter((d) => d.avg !== null);
  if (pts.length < 2) return <Empty text={`A trend needs at least two ${grain}s with ratings. Check back as more feedback arrives.`} />;
  return (
    <ResponsiveContainer width="100%" height="100%"><AreaChart data={pts} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
      <defs><linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d9a22a" stopOpacity={0.35} /><stop offset="100%" stopColor="#d9a22a" stopOpacity={0.02} /></linearGradient></defs>
      <CartesianGrid stroke={C.grid} strokeDasharray="4 4" vertical={false} /><XAxis dataKey="label" {...axis} minTickGap={24} /><YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} {...axis} />
      <Tooltip {...tip} formatter={(v, _n, p) => [`${v} / 5 (${p.payload.count} response${p.payload.count === 1 ? "" : "s"})`, "Average rating"]} />
      <Area type="monotone" dataKey="avg" name="Average rating" stroke="#b88416" strokeWidth={3} fill="url(#trendFill)" dot={{ r: 4, fill: "#fff", stroke: "#b88416", strokeWidth: 2 }} activeDot={{ r: 6 }} />
    </AreaChart></ResponsiveContainer>
  );
}

export function VolumeBar({ data }: { data: Analytics["series"] }) {
  if (!data.length) return <Empty />;
  return (
    <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
      <CartesianGrid stroke={C.grid} strokeDasharray="4 4" vertical={false} /><XAxis dataKey="label" {...axis} minTickGap={24} /><YAxis allowDecimals={false} {...axis} />
      <Tooltip {...tip} cursor={{ fill: "#f6efe6" }} formatter={(v) => [String(v), "Responses"]} />
      <Bar dataKey="count" name="Responses" fill={C.forestLight} radius={[10, 10, 0, 0]} maxBarSize={34} />
    </BarChart></ResponsiveContainer>
  );
}

export function TopicsBar({ data }: { data: Analytics["topics"] }) {
  if (!data.length) return <Empty text="No topics have been raised yet." />;
  return (
    <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }}>
      <CartesianGrid stroke={C.grid} horizontal={false} /><XAxis type="number" allowDecimals={false} {...axis} /><YAxis type="category" dataKey="topic" width={120} {...axis} />
      <Tooltip {...tip} cursor={{ fill: "#f6efe6" }} formatter={(v) => [String(v), "Responses mentioning this"]} />
      <Bar dataKey="count" name="Responses" fill={C.clay} radius={[0, 10, 10, 0]} maxBarSize={20} label={{ position: "right", fontSize: 12, fill: C.text }} />
    </BarChart></ResponsiveContainer>
  );
}

export function GrainTabs({ grain, base }: { grain: string; base: string }) {
  return (
    <div className="inline-flex rounded-full bg-sand-100 p-1 text-xs" role="group" aria-label="Group by">
      {(["day", "week", "month"] as const).map((g) => (
        <Link key={g} href={`${base}${base.includes("?") ? "&" : "?"}grain=${g}`} scroll={false} aria-current={grain === g} className={`rounded-full px-3 py-1 font-semibold capitalize ${grain === g ? "bg-forest-800 text-white shadow-sm" : "text-ink-mute hover:text-ink"}`}>{g}</Link>
      ))}
    </div>
  );
}
