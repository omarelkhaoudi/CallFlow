import { GripVertical, UserPlus, Phone, Calendar, DollarSign, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "../api/client";
import { Card } from "../components/ui/Card";
import { demoLeads, agents as mockAgents } from "../data/mock";
import { useApiResource } from "../hooks/useApiResource";

const columns = [
  { id: "PROSPECT", label: "Prospect", color: "bg-blue-500/20 text-blue-300", icon: UserPlus },
  { id: "INTERESTED", label: "Interested", color: "bg-purple-500/20 text-purple-300", icon: Phone },
  { id: "CALLBACK", label: "Callback", color: "bg-yellow-500/20 text-yellow-300", icon: Calendar },
  { id: "NEGOTIATION", label: "Negotiation", color: "bg-orange-500/20 text-orange-300", icon: DollarSign },
  { id: "SIGNED", label: "Signed", color: "bg-teal-500/20 text-teal-300", icon: CheckCircle },
  { id: "REJECTED", label: "Rejected", color: "bg-red-500/20 text-red-300", icon: XCircle }
];

export function Pipeline() {
  const { data: leadsData, setData: setLeadsData, reload, error } = useApiResource("/leads", { items: demoLeads });
  const { data: usersData } = useApiResource("/users", mockAgents);
  const leads = leadsData.items || leadsData || [];
  const agents = usersData || [];

  const [draggingId, setDraggingId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  async function moveLead(leadId, pipelineStage) {
    const nextItems = leads.map((lead) => lead.id === leadId ? { ...lead, pipelineStage } : lead);
    setLeadsData({ ...leadsData, items: nextItems });
    try {
      await api.patch(`/leads/${leadId}`, { pipelineStage });
      reload();
    } catch {
      toast.message("Pipeline updated locally until the API is connected");
    }
  }

  async function assignAgent(leadId, agentId) {
    const assignedAgent = agents.find(a => a.id === agentId);
    if (!assignedAgent) return;
    
    const nextItems = leads.map((lead) => lead.id === leadId ? { ...lead, assignedAgent } : lead);
    setLeadsData({ ...leadsData, items: nextItems });
    
    try {
      await api.patch(`/leads/${leadId}`, { assignedAgentId: agentId });
      toast.success(`Agent assigned to lead`);
      reload();
    } catch {
      toast.message("Agent assigned locally until API is connected");
    }
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Sales Pipeline</h2>
        <p className="mt-1 text-white/50">{error ? "Demo Kanban shown while the backend is offline." : "Drag & drop Kanban board with live assignment."}</p>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 flex-1 h-full scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {columns.map((col) => {
          const cards = leads.filter((lead) => lead.pipelineStage === col.id);
          const isDragOver = dragOverColumn === col.id;
          
          return (
            <div
              key={col.id}
              className={`min-w-[300px] flex flex-col rounded-2xl border transition-colors duration-200 ${isDragOver ? "border-white/30 bg-white/5" : "border-white/5 bg-black/20"}`}
              onDragOver={(event) => {
                event.preventDefault();
                setDragOverColumn(col.id);
              }}
              onDragLeave={() => setDragOverColumn(null)}
              onDrop={(event) => {
                event.preventDefault();
                setDragOverColumn(null);
                if (draggingId) {
                  moveLead(draggingId, col.id);
                }
              }}
            >
              <div className="mb-4 flex items-center justify-between p-4 pb-0">
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg ${col.color}`}>
                    <col.icon size={16} />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide uppercase">{col.label}</h3>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/70">{cards.length}</span>
              </div>
              
              <div className="space-y-3 p-4 flex-1 overflow-y-auto">
                {cards.map((lead) => (
                  <Card 
                    key={lead.id} 
                    className={`cursor-grab active:cursor-grabbing p-4 transition-all hover:scale-[1.02] hover:border-white/20 ${draggingId === lead.id ? 'opacity-50 scale-95' : 'opacity-100'}`}
                    draggable 
                    onDragStart={(e) => {
                      setDraggingId(lead.id);
                      e.dataTransfer.effectAllowed = "move";
                    }} 
                    onDragEnd={() => setDraggingId(null)}
                  >
                    <div className="mb-3 flex items-start justify-between group">
                      <div>
                        <p className="font-semibold text-[15px] group-hover:text-teal-300 transition-colors">{lead.fullName}</p>
                        <p className="text-xs text-white/45 mt-0.5">{lead.city}</p>
                      </div>
                      <GripVertical size={16} className="text-white/20 cursor-grab active:cursor-grabbing" />
                    </div>
                    
                    <div className="mb-3 flex items-center gap-2">
                      <div className="relative flex-1">
                        <select 
                          className="w-full appearance-none bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white/70 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-transparent transition-all cursor-pointer hover:bg-white/10"
                          value={lead.assignedAgent?.id || lead.assignedAgentId || ""}
                          onChange={(e) => assignAgent(lead.id, e.target.value)}
                        >
                          <option value="" disabled className="bg-zinc-900">Assign Agent</option>
                          {agents.map(agent => (
                            <option key={agent.id} value={agent.id} className="bg-zinc-900">
                              {agent.name}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white/40">
                          <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                      <span className="text-sm font-semibold text-teal-300">
                        {lead.value ? `$${lead.value.toLocaleString()}` : "$0"}
                      </span>
                      {lead.tags && lead.tags.length > 0 && (
                        <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white/60">
                          {lead.tags[0]}
                        </span>
                      )}
                    </div>
                  </Card>
                ))}
                
                {cards.length === 0 && (
                  <div className="h-24 rounded-xl border border-dashed border-white/10 flex items-center justify-center text-white/30 text-sm">
                    Drop leads here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
