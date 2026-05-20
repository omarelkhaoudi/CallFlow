import { Activity, BadgeCheck, Banknote, Phone, Target, TrendingUp, Users } from "lucide-react";
import { useEffect } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { io } from "socket.io-client";
import { API_URL } from "../api/client";
import { Card, StatCard } from "../components/ui/Card";
import { agents, chartData } from "../data/mock";
import { useApiResource } from "../hooks/useApiResource";

export function Dashboard() {
  const fallback = {
    metrics: {
      totalLeads: 1284,
      leadsToday: 61,
      signedContracts: 146,
      conversionRate: 32,
      callsMade: 682,
      revenue: 42800
    },
    bestAgents: agents,
    dailyPerformance: chartData,
    recentActivities: []
  };
  const { data, reload, error } = useApiResource("/analytics/dashboard", fallback);
  const metrics = data.metrics || fallback.metrics;

  useEffect(() => {
    const socket = io(API_URL, { transports: ["websocket"] });
    socket.on("lead:created", reload);
    socket.on("lead:updated", reload);
    socket.on("call:created", reload);
    return () => socket.disconnect();
  }, [reload]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold text-teal-300">Live operations</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">Command center</h2>
        </div>
        <p className="text-sm text-white/50">{error ? "Demo analytics shown until the API is connected." : "Realtime analytics for daily call center performance."}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total leads" value={metrics.totalLeads.toLocaleString()} trend="+18% this week" />
        <StatCard icon={Target} label="Leads today" value={metrics.leadsToday.toLocaleString()} trend="Assigned in the current day" tone="text-sky-300" />
        <StatCard icon={BadgeCheck} label="Signed contracts" value={metrics.signedContracts.toLocaleString()} trend={`${metrics.conversionRate}% conversion`} tone="text-emerald-300" />
        <StatCard icon={Banknote} label="Revenue generated" value={`$${Math.round(metrics.revenue).toLocaleString()}`} trend="Estimated contract value" tone="text-fuchsia-300" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Daily performance</h3>
            <TrendingUp size={20} className="text-teal-300" />
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.dailyPerformance || chartData}>
                <defs>
                  <linearGradient id="calls" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
                <XAxis dataKey="day" stroke="rgba(255,255,255,.45)" />
                <YAxis stroke="rgba(255,255,255,.45)" />
                <Tooltip contentStyle={{ background: "#10131b", border: "1px solid rgba(255,255,255,.12)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="calls" stroke="#2dd4bf" fill="url(#calls)" strokeWidth={3} />
                <Area type="monotone" dataKey="signed" stroke="#f0abfc" fill="transparent" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Best agents</h3>
            <Activity size={20} className="text-teal-300" />
          </div>
          <div className="space-y-4">
            {(data.bestAgents || agents).slice(0, 5).map((agent, index) => (
              <div key={agent.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-sm font-bold text-ink">{index + 1}</div>
                  <div>
                    <p className="font-semibold">{agent.name}</p>
                    <p className="text-sm text-white/45">{agent.calls} calls</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{agent.contracts}</p>
                  <p className="text-xs text-white/45">contracts</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={Phone} label="Calls made" value={metrics.callsMade.toLocaleString()} />
        <StatCard icon={TrendingUp} label="Conversion rate" value={`${metrics.conversionRate}%`} tone="text-emerald-300" />
        <StatCard icon={Activity} label="Recent activity" value={(data.recentActivities || []).length.toLocaleString()} tone="text-fuchsia-300" />
      </div>
    </div>
  );
}
