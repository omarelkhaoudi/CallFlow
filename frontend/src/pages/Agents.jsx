import { Plus, UserRoundCheck } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { agents } from "../data/mock";
import { useApiResource } from "../hooks/useApiResource";

export function Agents() {
  const { data: users, error } = useApiResource("/users", agents);
  const agentList = users.map((user) => ({
    ...user,
    calls: user.stats?.calls ?? user.calls ?? 0,
    contracts: user.stats?.contracts ?? user.contracts ?? 0,
    conversion: user.stats?.leads ? Math.round((user.stats.contracts / user.stats.leads) * 100) : user.conversion ?? 0,
    commission: user.stats?.commission ?? user.commission ?? 0
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Agents</h2>
          <p className="mt-1 text-white/50">{error ? "Demo agent performance shown until the API is online." : "Create agents, assign leads, and monitor daily production."}</p>
        </div>
        <Button><Plus size={16} /> Create agent</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agentList.map((agent) => (
          <Card key={agent.id}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-white text-lg font-bold text-ink">{agent.name[0]}</div>
                <div>
                  <h3 className="font-semibold">{agent.name}</h3>
                  <p className="text-sm text-white/45">{agent.email}</p>
                </div>
              </div>
              <UserRoundCheck size={20} className="text-teal-300" />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white/5 p-3"><p className="font-bold">{agent.calls}</p><p className="text-xs text-white/45">Calls</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="font-bold">{agent.contracts}</p><p className="text-xs text-white/45">Signed</p></div>
              <div className="rounded-xl bg-white/5 p-3"><p className="font-bold">{agent.conversion}%</p><p className="text-xs text-white/45">Conv.</p></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
