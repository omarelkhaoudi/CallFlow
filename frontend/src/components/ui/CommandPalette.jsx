import { AnimatePresence, motion } from "framer-motion";
import { Search, User, Workflow, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoLeads, agents as demoAgents } from "../../data/mock";
import { useApiResource } from "../../hooks/useApiResource";
import { useUiStore } from "../../store/uiStore";

export function CommandPalette() {
  const { commandOpen, setCommandOpen } = useUiStore();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const { data: leadsData } = useApiResource("/leads", { items: demoLeads });
  const { data: usersData } = useApiResource("/users", demoAgents);
  
  const leads = leadsData?.items || leadsData || [];
  const agents = usersData || [];

  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      }
      if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [commandOpen, setCommandOpen]);

  useEffect(() => {
    if (!commandOpen) setQuery("");
  }, [commandOpen]);

  const filteredLeads = useMemo(() => 
    leads.filter(lead => 
      `${lead.fullName} ${lead.phone} ${lead.city}`.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5),
  [leads, query]);

  const filteredAgents = useMemo(() => 
    agents.filter(agent => 
      `${agent.name} ${agent.email}`.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 3),
  [agents, query]);

  function handleSelectLead(leadId) {
    setCommandOpen(false);
    navigate(`/leads`);
  }

  function handleSelectAgent(agentId) {
    setCommandOpen(false);
    navigate(`/agents`);
  }

  return (
    <AnimatePresence>
      {commandOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 sm:px-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/80 backdrop-blur-sm" 
            onClick={() => setCommandOpen(false)}
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/5"
          >
            <div className="flex items-center border-b border-white/10 px-4">
              <Search className="h-5 w-5 text-teal-400" />
              <input 
                autoFocus
                className="flex-1 bg-transparent px-4 py-5 text-lg font-medium text-white placeholder-white/30 outline-none"
                placeholder="Search leads, agents, or type a command..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button onClick={() => setCommandOpen(false)} className="rounded-lg p-2 text-white/40 hover:bg-white/5 hover:text-white transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] min-h-[150px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-white/10">
              {query.length > 0 && filteredLeads.length === 0 && filteredAgents.length === 0 ? (
                <p className="py-14 text-center text-sm font-medium text-white/40">No results found for "{query}".</p>
              ) : (
                <>
                  {filteredLeads.length > 0 && (
                    <div className="mb-4">
                      <p className="px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-widest text-teal-500/80">Leads</p>
                      {filteredLeads.map(lead => (
                        <button 
                          key={lead.id}
                          onClick={() => handleSelectLead(lead.id)}
                          className="group flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors hover:bg-teal-500/10 hover:text-teal-300"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 group-hover:bg-teal-500/20 group-hover:text-teal-400 transition-colors">
                              <Workflow size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors">{lead.fullName}</p>
                              <p className="text-xs font-medium text-white/40">{lead.city} • {lead.status.replace("_", " ")}</p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-white/30 opacity-0 group-hover:opacity-100 group-hover:text-teal-500/50 transition-opacity">Jump to</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {filteredAgents.length > 0 && (
                    <div>
                      <p className="px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-widest text-emerald-500/80">Agents</p>
                      {filteredAgents.map(agent => (
                        <button 
                          key={agent.id}
                          onClick={() => handleSelectAgent(agent.id)}
                          className="group flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors hover:bg-emerald-500/10 hover:text-emerald-300"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors">
                              <User size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">{agent.name}</p>
                              <p className="text-xs font-medium text-white/40">{agent.email}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {query.length === 0 && (
                    <div className="py-12 text-center">
                      <p className="text-sm font-medium text-white/40">Start typing to search across your CRM.</p>
                      <div className="mt-4 flex justify-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60"><Workflow size={12}/> Leads</span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60"><User size={12}/> Agents</span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-white/5 bg-white/[0.02] px-4 py-3">
               <div className="flex items-center gap-4 text-[11px] font-semibold text-white/30">
                 <span className="flex items-center gap-1.5"><kbd className="rounded bg-black/40 px-1.5 py-0.5 text-white/50 ring-1 ring-white/10">↑</kbd><kbd className="rounded bg-black/40 px-1.5 py-0.5 text-white/50 ring-1 ring-white/10">↓</kbd> to navigate</span>
                 <span className="flex items-center gap-1.5"><kbd className="rounded bg-black/40 px-1.5 py-0.5 text-white/50 ring-1 ring-white/10">↵</kbd> to select</span>
                 <span className="flex items-center gap-1.5"><kbd className="rounded bg-black/40 px-1.5 py-0.5 text-white/50 ring-1 ring-white/10">esc</kbd> to close</span>
               </div>
               <div className="text-[10px] font-bold uppercase tracking-widest text-teal-500/40">CallFlow Command</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
