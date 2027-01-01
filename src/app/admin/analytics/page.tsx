"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  CalendarDays,
  Globe2,
  MousePointerClick,
  Users,
} from "lucide-react";

type CountRow = { name: string; views: number };
type Analytics = {
  totalViews: number;
  uniqueVisitors: number;
  from: string;
  to: string;
  daysWithActivity: number;
  chart: Array<{ date: string; views: number }>;
  topPages: Array<{ path: string; views: number }>;
  devices: CountRow[];
  browsers: CountRow[];
  operatingSystems: CountRow[];
  referrers: CountRow[];
  recentEvents: Array<{ path: string; device: string; browser: string; createdAt: string }>;
};

function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function rangeForDays(days: number) {
  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days + 1);
  return { from: isoDate(start), to: isoDate(end) };
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00.000Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Breakdown({ title, rows }: { title: string; rows: CountRow[] }) {
  const total = rows.reduce((sum, row) => sum + row.views, 0);
  return (
    <section className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
      <h2 className="font-black text-[#18372b]">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-5 text-sm text-[#718078]">No data for this date range.</p>
      ) : (
        <div className="mt-5 space-y-4">
          {rows.map((row) => {
            const percent = total ? (row.views / total) * 100 : 0;
            return (
              <div key={row.name}>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="truncate font-bold text-[#5c7067]">{row.name}</span>
                  <span className="shrink-0 font-black text-[#18372b]">
                    {row.views.toLocaleString()} <span className="font-medium text-[#718078]">· {Math.round(percent)}%</span>
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f4f3ed]">
                  <div className="h-full rounded-full bg-[#0b5d3b]" style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function AnalyticsPage() {
  const [initialRange] = useState(() => rangeForDays(30));
  const [from, setFrom] = useState(initialRange.from);
  const [to, setTo] = useState(initialRange.to);
  const [range, setRange] = useState(initialRange);
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch(`/api/analytics?from=${range.from}&to=${range.to}`);
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Unable to load analytics.");
        if (!cancelled) {
          setData(result as Analytics);
          setError("");
        }
      } catch (reason) {
        if (!cancelled) {
          setData(null);
          setError(reason instanceof Error ? reason.message : "Unable to load analytics.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [range]);

  function applyRange(nextRange = { from, to }) {
    if (nextRange.from > nextRange.to) {
      setError("The start date must be on or before the end date.");
      return;
    }
    setFrom(nextRange.from);
    setTo(nextRange.to);
    setLoading(true);
    setError("");
    setRange(nextRange);
  }

  const maxViews = Math.max(...(data?.chart.map((point) => point.views) ?? []), 1);
  const averageViews = data?.uniqueVisitors ? data.totalViews / data.uniqueVisitors : 0;
  const cards = [
    { label: "Page views", value: data?.totalViews.toLocaleString() ?? "—", hint: "Total tracked visits", icon: MousePointerClick },
    { label: "Unique visitors", value: data?.uniqueVisitors.toLocaleString() ?? "—", hint: "Distinct visitor IDs", icon: Users },
    { label: "Views per visitor", value: averageViews.toFixed(1), hint: "Average pages viewed", icon: Activity },
    { label: "Active days", value: data ? `${data.daysWithActivity} / ${data.chart.length}` : "—", hint: "Days with at least one view", icon: CalendarDays },
  ];

  const labelIndexes = new Set([0, Math.floor(((data?.chart.length ?? 1) - 1) / 2), (data?.chart.length ?? 1) - 1]);

  return (
    <main className="p-5 lg:p-8">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Performance</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Analytics</h1>
          <p className="mt-2 text-sm text-[#718078]">Explore visits, popular pages, traffic sources and visitor technology.</p>
        </div>

        <form
          className="flex flex-col gap-3 rounded-[8px] border border-[#0b5d3b]/10 bg-white p-4 sm:flex-row sm:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            applyRange();
          }}
        >
          <label className="text-xs font-bold text-[#5c7067]">
            From
            <input
              type="date"
              required
              value={from}
              max={to}
              onChange={(event) => setFrom(event.target.value)}
              className="mt-1 block h-10 rounded-[5px] border border-[#0b5d3b]/15 px-2 text-sm text-[#18372b]"
            />
          </label>
          <label className="text-xs font-bold text-[#5c7067]">
            To
            <input
              type="date"
              required
              value={to}
              min={from}
              onChange={(event) => setTo(event.target.value)}
              className="mt-1 block h-10 rounded-[5px] border border-[#0b5d3b]/15 px-2 text-sm text-[#18372b]"
            />
          </label>
          <button type="submit" className="h-10 rounded-[5px] bg-[#0b5d3b] px-4 text-xs font-black text-white hover:bg-[#063d28]">
            Apply dates
          </button>
          <div className="flex gap-1 border-t border-[#0b5d3b]/10 pt-2 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
            {[["Today", 1], ["7 days", 7], ["30 days", 30], ["90 days", 90]].map(([label, days]) => {
              const preset = rangeForDays(Number(days));
              const active = range.from === preset.from && range.to === preset.to;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => applyRange(preset)}
                  className={`rounded-[4px] px-2 py-2 text-[11px] font-bold ${
                    active ? "bg-[#edf6ef] text-[#0b5d3b]" : "text-[#718078] hover:bg-[#f8f6ee]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </form>
      </div>

      {error && <p role="alert" className="mt-5 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      <div className="mt-6 flex items-center justify-between gap-3 text-xs text-[#718078]">
        <span>Report period: <strong className="font-bold text-[#18372b]">{formatDate(range.from)} – {formatDate(range.to)}</strong></span>
        {loading && <span className="animate-pulse">Updating report…</span>}
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, hint, icon: Icon }) => (
          <article key={label} className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#718078]">{label}</p>
                <p className="mt-3 text-3xl font-black text-[#18372b]">{value}</p>
                <p className="mt-2 text-[11px] text-[#718078]">{hint}</p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-[6px] bg-[#edf6ef] text-[#0b5d3b]"><Icon size={18} /></div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_.8fr]">
        <section className="min-w-0 rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-black text-[#18372b]">Visitor activity</h2>
              <p className="mt-1 text-xs text-[#718078]">Daily page views across the selected period</p>
            </div>
            <span className="rounded-full bg-[#f8f6ee] px-3 py-1 text-xs font-bold text-[#5c7067]">
              {data?.chart.length ?? 0} {data?.chart.length === 1 ? "day" : "days"}
            </span>
          </div>
          {!data?.chart.length ? (
            <p className="grid h-64 place-items-center text-sm text-[#718078]">{loading ? "Loading activity…" : "No visitor activity in this date range."}</p>
          ) : (
            <div className="mt-8">
              <div className="relative flex h-56 items-end gap-[2px] border-b border-l border-[#0b5d3b]/10 px-2">
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-px">
                  {[0, 1, 2, 3].map((line) => <div key={line} className="border-t border-dashed border-[#0b5d3b]/10" />)}
                </div>
                {data.chart.map((point, index) => (
                  <div key={point.date} className="group relative z-10 flex h-full min-w-0 flex-1 items-end">
                    <div
                      className="w-full rounded-t-[2px] bg-[#0b5d3b] transition-colors group-hover:bg-[#d4af37]"
                      style={{ height: `${Math.max((point.views / maxViews) * 100, point.views ? 2 : 0)}%` }}
                      title={`${point.date}: ${point.views} views`}
                    />
                    <span className="pointer-events-none absolute -top-8 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap rounded bg-[#063d28] px-2 py-1 text-[10px] text-white group-hover:block">
                      {point.date}: {point.views}
                    </span>
                    {labelIndexes.has(index) && (
                      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-[#718078]">
                        {point.date.slice(5)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-10 flex items-center justify-between text-xs text-[#718078]">
                <span>Peak: {maxViews.toLocaleString()} views/day</span>
                <span>All dates shown in UTC</span>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
          <div className="flex items-center gap-2">
            <Globe2 size={17} className="text-[#0b5d3b]" />
            <h2 className="font-black text-[#18372b]">Most visited pages</h2>
          </div>
          {!data?.topPages.length ? (
            <p className="mt-5 text-sm text-[#718078]">No page visits recorded in this period.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {data.topPages.map((item, index) => {
                const share = data.totalViews ? (item.views / data.totalViews) * 100 : 0;
                return (
                  <div key={item.path}>
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="min-w-0 truncate font-bold text-[#5c7067]"><span className="mr-2 text-[#b0a78d]">{String(index + 1).padStart(2, "0")}</span>{item.path}</span>
                      <span className="shrink-0 font-black text-[#18372b]">{item.views.toLocaleString()}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f4f3ed]">
                      <div className="h-full rounded-full bg-[#d4af37]" style={{ width: `${share}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Breakdown title="Devices" rows={data?.devices ?? []} />
        <Breakdown title="Browsers" rows={data?.browsers ?? []} />
        <Breakdown title="Operating systems" rows={data?.operatingSystems ?? []} />
        <Breakdown title="Traffic sources" rows={data?.referrers ?? []} />
      </div>

      <section className="mt-6 overflow-hidden rounded-[8px] border border-[#0b5d3b]/10 bg-white">
        <div className="flex items-center justify-between border-b border-[#0b5d3b]/10 px-5 py-4">
          <div>
            <h2 className="font-black text-[#18372b]">Recent page views</h2>
            <p className="mt-1 text-xs text-[#718078]">Latest tracked activity in this date range</p>
          </div>
          <Activity size={18} className="text-[#0b5d3b]" />
        </div>
        {!data?.recentEvents.length ? (
          <p className="p-5 text-sm text-[#718078]">No recent page views to show.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="bg-[#faf9f4] text-[10px] uppercase tracking-[.12em] text-[#718078]">
                <tr>
                  <th className="px-5 py-3 font-black">Page</th>
                  <th className="px-5 py-3 font-black">Device</th>
                  <th className="px-5 py-3 font-black">Browser</th>
                  <th className="px-5 py-3 font-black">Date & time</th>
                </tr>
              </thead>
              <tbody>
                {data.recentEvents.map((event, index) => (
                  <tr key={`${event.createdAt}-${index}`} className="border-t border-[#0b5d3b]/8">
                    <td className="max-w-[360px] truncate px-5 py-3 font-bold text-[#18372b]">{event.path}</td>
                    <td className="px-5 py-3 text-[#5c7067]">{event.device}</td>
                    <td className="px-5 py-3 text-[#5c7067]">{event.browser}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-[#718078]">{new Date(event.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
