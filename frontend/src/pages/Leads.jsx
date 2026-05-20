import { Download, Edit3, Plus, Search, SlidersHorizontal, Trash2, Upload } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { api } from "../api/client";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Field, Select } from "../components/ui/Field";
import { demoLeads } from "../data/mock";
import { useApiResource } from "../hooks/useApiResource";

const statuses = ["NEW", "INTERESTED", "CALLBACK", "SIGNED", "REJECTED", "NO_ANSWER"];
const stages = ["PROSPECT", "INTERESTED", "CALLBACK", "NEGOTIATION", "SIGNED", "REJECTED"];
const emptyLead = { fullName: "", phone: "", city: "", energySupplier: "", status: "NEW", pipelineStage: "PROSPECT", value: 0, notes: "", tags: "" };

export function Leads() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyLead);
  const fileInputRef = useRef(null);
  
  const { data, setData, reload, loading, error } = useApiResource("/leads", { items: demoLeads, meta: { page: 1, limit: 25, total: demoLeads.length } });
  const leads = data.items || data;
  const filtered = useMemo(() => leads.filter((lead) =>
    (!query || `${lead.fullName} ${lead.phone} ${lead.city}`.toLowerCase().includes(query.toLowerCase())) &&
    (!status || lead.status === status)
  ), [leads, query, status]);

  function openForm(lead) {
    setEditing(lead || null);
    setForm(lead ? { ...lead, tags: (lead.tags || []).join(", ") } : emptyLead);
    setFormOpen(true);
  }

  async function saveLead(event) {
    event.preventDefault();
    const payload = {
      ...form,
      value: Number(form.value || 0),
      tags: typeof form.tags === "string" ? form.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : form.tags
    };

    try {
      if (editing) await api.patch(`/leads/${editing.id}`, payload);
      else await api.post("/leads", payload);
      toast.success(editing ? "Lead updated" : "Lead created");
      setFormOpen(false);
      reload();
    } catch (err) {
      if (!editing) {
        const localLead = { ...payload, id: crypto.randomUUID(), assignedAgent: { name: "Unassigned" } };
        setData({ ...data, items: [localLead, ...leads] });
        setFormOpen(false);
      }
      toast[editing ? "error" : "success"](editing ? "Unable to update lead" : "Lead added locally until the API is connected");
    }
  }

  async function deleteLead(id) {
    setData({ ...data, items: leads.filter((lead) => lead.id !== id) });
    try {
      await api.delete(`/leads/${id}`);
      toast.success("Lead deleted");
    } catch {
      toast.message("Lead removed from the current view");
    }
  }

  function exportCSV() {
    const headers = ["ID", "Name", "Phone", "City", "Status", "Pipeline Stage", "Value", "Tags"];
    const csvContent = [
      headers.join(","),
      ...filtered.map(l => 
        [l.id, `"${l.fullName}"`, `"${l.phone}"`, `"${l.city}"`, l.status, l.pipelineStage, l.value, `"${(l.tags || []).join(";")}"`].join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV exported successfully");
  }

  function importCSV(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target.result;
      const rows = text.split("\n").filter(row => row.trim().length > 0);
      
      if (rows.length <= 1) {
        toast.error("File is empty or invalid format");
        return;
      }
      
      let importedCount = 0;
      let localLeads = [...leads];

      // Simple CSV parse assuming: Name, Phone, City, Value
      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i].split(",").map(c => c.replace(/"/g, "").trim());
        if (cols.length >= 3) {
          const payload = {
            fullName: cols[0] || "Unknown",
            phone: cols[1] || "",
            city: cols[2] || "",
            value: Number(cols[3] || 0),
            status: "NEW",
            pipelineStage: "PROSPECT",
            tags: []
          };
          
          try {
            await api.post("/leads", payload);
            importedCount++;
          } catch {
            localLeads.push({ ...payload, id: crypto.randomUUID(), assignedAgent: null });
            importedCount++;
          }
        }
      }
      
      if (importedCount > 0) {
        setData({ ...data, items: localLeads });
        reload();
        toast.success(`Successfully imported ${importedCount} leads`);
      }
      
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    
    reader.readAsText(file);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Leads Database</h2>
          <p className="mt-1 text-white/50">Manage your contacts, import lists, and export data.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input type="file" accept=".csv" className="hidden" ref={fileInputRef} onChange={importCSV} />
          <Button variant="ghost" className="border border-white/5 bg-white/5 hover:bg-white/10" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> Import CSV
          </Button>
          <Button variant="ghost" className="border border-white/5 bg-white/5 hover:bg-white/10" onClick={exportCSV}>
            <Download size={16} /> Export
          </Button>
          <Button onClick={() => openForm()} className="bg-teal-500 hover:bg-teal-400 text-ink shadow-[0_0_15px_rgba(45,212,191,0.3)]">
            <Plus size={16} /> Add lead
          </Button>
        </div>
      </div>
      {error && <p className="rounded-xl border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">Demo leads are displayed because the API is not reachable.</p>}
      
      <Card className="p-4 border-white/5 shadow-card">
        <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-white/35" size={18} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full rounded-xl border border-white/5 bg-black/20 py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-teal-400/50 focus:bg-white/5 transition-colors" placeholder="Search by name, phone, city..." />
          </div>
          <Select label="" value={status} onChange={(e) => setStatus(e.target.value)} className="bg-black/20 border-white/5">
            <option value="" className="bg-ink text-white">All statuses</option>
            {statuses.map((item) => <option key={item} value={item} className="bg-ink text-white">{item.replace("_", " ")}</option>)}
          </Select>
          <Button variant="ghost" className="border border-white/5 bg-white/5"><SlidersHorizontal size={16} /> Filters</Button>
        </div>
      </Card>

      {formOpen && (
        <Card className="border-teal-500/20 shadow-[0_0_30px_rgba(45,212,191,0.05)]">
          <form onSubmit={saveLead} className="grid gap-5 md:grid-cols-3">
            <Field label="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
            <Field label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <Field label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
            <Field label="Energy supplier" value={form.energySupplier || ""} onChange={(e) => setForm({ ...form, energySupplier: e.target.value })} />
            <Select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {statuses.map((item) => <option key={item} value={item} className="bg-ink text-white">{item.replace("_", " ")}</option>)}
            </Select>
            <Select label="Pipeline" value={form.pipelineStage} onChange={(e) => setForm({ ...form, pipelineStage: e.target.value })}>
              {stages.map((item) => <option key={item} value={item} className="bg-ink text-white">{item}</option>)}
            </Select>
            <Field label="Contract value" type="number" value={form.value || 0} onChange={(e) => setForm({ ...form, value: e.target.value })} />
            <Field label="Tags" value={form.tags || ""} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="solar, vip" />
            <div className="flex items-end gap-3 md:col-span-1">
              <Button type="submit" className="w-full bg-teal-500 hover:bg-teal-400 text-ink">{editing ? "Update" : "Save"}</Button>
              <Button type="button" variant="ghost" className="w-full bg-white/5 hover:bg-white/10" onClick={() => setFormOpen(false)}>Cancel</Button>
            </div>
          </form>
        </Card>
      )}

      <Card className="overflow-hidden p-0 border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-white/5 bg-black/20 text-white/50">
              <tr>
                <th className="px-6 py-4 font-medium tracking-wide">Lead</th>
                <th className="px-6 py-4 font-medium tracking-wide">City</th>
                <th className="px-6 py-4 font-medium tracking-wide">Status</th>
                <th className="px-6 py-4 font-medium tracking-wide">Assigned agent</th>
                <th className="px-6 py-4 font-medium tracking-wide">Value</th>
                <th className="px-6 py-4 font-medium tracking-wide text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading && <tr><td className="px-6 py-8 text-center text-white/50" colSpan="6">Loading leads...</td></tr>}
              {filtered.map((lead) => (
                <tr key={lead.id} className="group transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-white">{lead.fullName}</p>
                    <p className="mt-0.5 text-xs font-medium text-white/40">{lead.phone}</p>
                  </td>
                  <td className="px-6 py-4 text-white/70">{lead.city}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-teal-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-400 ring-1 ring-inset ring-teal-500/20">
                      {lead.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-white/70">{lead.assignedAgent?.name || <span className="text-white/30 italic">Unassigned</span>}</td>
                  <td className="px-6 py-4 font-medium text-white/90">${lead.value?.toLocaleString() || 0}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/60 transition-colors hover:bg-teal-500/20 hover:text-teal-400" aria-label="Edit lead" onClick={() => openForm(lead)}><Edit3 size={14} /></button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white/60 transition-colors hover:bg-red-500/20 hover:text-red-400" aria-label="Delete lead" onClick={() => deleteLead(lead.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td className="px-6 py-12 text-center" colSpan="6">
                    <p className="text-white/40">No leads found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
