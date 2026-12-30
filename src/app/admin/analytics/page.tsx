"use client";

import { useEffect, useState } from "react";
import { Eye, Monitor, MousePointerClick, Users } from "lucide-react";

type Analytics = {
  totalViews: number;
  uniqueVisitors: number;
  chart: Array<{ date: string; views: number }>;
  topPages: Array<{ path: string; views: number }>;
  devices: Array<{ name: string; views: number }>;
  browsers: Array<{ name: string; views: number }>;
};

export default function AnalyticsPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Analytics>({ totalViews: 0, uniqueVisitors: 0, chart: [], topPages: [], devices: [], browsers: [] });

  useEffect(() => {
    fetch(`/api/analytics?days=${days}`).then((r) => r.json()).then(setData).catch(() => undefined);
  }, [days]);

  const maxViews = Math.max(...data.chart.map((point) => point.views), 1);
  const cards = [
    ["Page views", data.totalViews.toLocaleString(), Eye],
    ["Unique visitors", data.uniqueVisitors.toLocaleString(), Users],
    ["Top page", data.topPages[0]?.path ?? "No data", MousePointerClick],
    ["Tracked devices", data.devices.reduce((sum, item) => sum + item.views, 0).toLocaleString(), Monitor],
  ] as const;

  return (
    <main className="p-5 lg:p-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#8b5e3c]">Performance</p>
          <h1 className="mt-2 text-3xl font-black text-[#18372b]">Analytics</h1>
        </div>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="h-11 rounded-[6px] border border-[#0b5d3b]/15 bg-white px-3 text-sm font-bold text-[#18372b]">
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
          <option value={365}>Last 12 months</option>
        </select>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, Icon]) => (
          <article key={label} className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
            <div className="flex items-start justify-between">
              <div className="min-w-0"><p className="text-xs font-bold text-[#718078]">{label}</p><p className="mt-3 truncate text-2xl font-black text-[#18372b]">{value}</p></div>
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-[#f8f6ee] text-[#0b5d3b]"><Icon size={17} /></div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_.45fr]">
        <section className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
          <div className="flex items-center justify-between"><h2 className="font-black text-[#18372b]">Visitor activity</h2><p className="text-xs text-[#718078]">Daily page views</p></div>
          <div className="mt-7 flex h-[260px] items-end gap-1 border-b border-l border-[#0b5d3b]/10 px-2">
            {data.chart.length === 0 ? <div className="m-auto text-sm text-[#718078]">No visitor activity yet</div> : data.chart.map((point) => (
              <div key={point.date} className="group relative flex h-full flex-1 items-end">
                <div className="w-full rounded-t-[3px] bg-[#0b5d3b] transition hover:bg-[#d4af37]" style={{ height: `${Math.max((point.views / maxViews) * 100, point.views ? 3 : 1)}%` }} title={`${point.date}: ${point.views} views`} />
                {days <= 7 && <span className="-bottom-6 absolute left-1/2 -translate-x-1/2 text-[9px] text-[#718078]">{point.date.slice(5)}</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
          <h2 className="font-black text-[#18372b]">Top pages</h2>
          <div className="mt-5 space-y-4">
            {data.topPages.length === 0 ? <p className="text-sm text-[#718078]">No page visits recorded</p> : data.topPages.map((item) => (
              <div key={item.path}>
                <div className="flex justify-between gap-3 text-xs"><span className="truncate font-bold text-[#5c7067]">{item.path}</span><span className="font-black text-[#18372b]">{item.views}</span></div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {[["Devices", data.devices], ["Browsers", data.browsers]].map(([label, items]) => (
          <section key={String(label)} className="rounded-[8px] border border-[#0b5d3b]/10 bg-white p-5">
            <h2 className="font-black text-[#18372b]">{String(label)}</h2>
            <div className="mt-5 space-y-4">
              {(items as Array<{ name: string; views: number }>).map((item) => {
                const total = (items as Array<{ name: string; views: number }>).reduce((sum, row) => sum + row.views, 0);
                const percent = total ? Math.round((item.views / total) * 100) : 0;
                return (
                  <div key={item.name}>
                    <div className="flex justify-between text-xs"><span className="font-bold text-[#5c7067]">{item.name}</span><span>{percent}%</span></div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f4f3ed]"><div className="h-full rounded-full bg-[#0b5d3b]" style={{ width: `${percent}%` }} /></div>
                  </div>
                );
              })}
              {(items as Array<{ name: string; views: number }>).length === 0 && <p className="text-sm text-[#718078]">No data yet</p>}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
