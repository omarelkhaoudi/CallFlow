import { Banknote, Gift, Medal } from "lucide-react";
import { Card, StatCard } from "../components/ui/Card";
import { agents } from "../data/mock";
import { useApiResource } from "../hooks/useApiResource";

export function Commissions() {
  const fallback = agents.map((agent) => ({ id: agent.id, agent, amount: agent.commission, bonus: 0, paid: false }));
  const { data: commissions } = useApiResource("/commissions", fallback);
  const total = commissions.reduce((sum, item) => sum + Number(item.amount || 0) + Number(item.bonus || 0), 0);
  const bonuses = commissions.reduce((sum, item) => sum + Number(item.bonus || 0), 0);
  const top = [...commissions].sort((a, b) => (Number(b.amount || 0) + Number(b.bonus || 0)) - (Number(a.amount || 0) + Number(a.bonus || 0)))[0]?.agent?.name || "Yassine";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Commissions</h2>
        <p className="mt-1 text-white/50">Automatic contract earnings, monthly payouts, and bonuses.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={Banknote} label="Monthly earnings" value={`$${total.toLocaleString()}`} />
        <StatCard icon={Gift} label="Bonuses" value={`$${bonuses.toLocaleString()}`} tone="text-fuchsia-300" />
        <StatCard icon={Medal} label="Top earner" value={top} tone="text-amber-300" />
      </div>
      <Card className="overflow-hidden p-0">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-white/10 text-white/45">
            <tr><th className="px-5 py-4">Agent</th><th>Lead</th><th>Period</th><th>Commission</th><th>Status</th></tr>
          </thead>
          <tbody>
            {commissions.map((item) => (
              <tr key={item.id} className="border-b border-white/5">
                <td className="px-5 py-4 font-semibold">{item.agent?.name || "Agent"}</td>
                <td>{item.lead?.fullName || "Monthly pool"}</td>
                <td>{item.month ? `${item.month}/${item.year}` : "Current"}</td>
                <td>${(Number(item.amount || 0) + Number(item.bonus || 0)).toLocaleString()}</td>
                <td><span className={`rounded-full px-3 py-1 text-xs ${item.paid ? "bg-emerald-300/10 text-emerald-200" : "bg-amber-300/10 text-amber-200"}`}>{item.paid ? "Paid" : "Calculated"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
