import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, StatCard } from "../components/ui/Card";
import { chartData } from "../data/mock";
import { Activity, PhoneCall, Trophy } from "lucide-react";
import { useApiResource } from "../hooks/useApiResource";

export function Analytics() {
  const fallback = { metrics: { callsMade: 682, conversionRate: 32 }, dailyPerformance: chartData };
  const { data } = useApiResource("/analytics", fallback);
  const weekly = data.dailyPerformance || chartData;
  const bestDay = [...weekly].sort((a, b) => b.signed - a.signed)[0]?.day || "Friday";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
        <p className="mt-1 text-white/50">Weekly statistics, call volume, and conversion tracking.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={PhoneCall} label="Weekly calls" value={(data.metrics?.callsMade || 0).toLocaleString()} />
        <StatCard icon={Trophy} label="Best day" value={bestDay} tone="text-fuchsia-300" />
        <StatCard icon={Activity} label="Avg. duration" value="4m 12s" tone="text-sky-300" />
      </div>
      <Card>
        <h3 className="mb-5 text-lg font-semibold">Lead to contract flow</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekly}>
              <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
              <XAxis dataKey="day" stroke="rgba(255,255,255,.45)" />
              <YAxis stroke="rgba(255,255,255,.45)" />
              <Tooltip contentStyle={{ background: "#10131b", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
              <Bar dataKey="leads" fill="#38bdf8" radius={[8, 8, 0, 0]} />
              <Bar dataKey="signed" fill="#2dd4bf" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
