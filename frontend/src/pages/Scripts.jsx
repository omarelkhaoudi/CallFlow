import { BookOpen, MessageSquareQuote, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "../components/ui/Card";
import { useApiResource } from "../hooks/useApiResource";

const fallbackScripts = [
  { title: "Opening pitch", category: "Sales Script", content: "Hello, this is CallFlow Energy. We help customers compare suppliers and reduce their monthly energy cost." },
  { title: "Too expensive", category: "Objection Handling", content: "I understand. We only recommend moving forward when the comparison shows a clear saving against your current plan." },
  { title: "Contract timing", category: "FAQ", content: "Most contracts are reviewed in 24 hours, with phone and email confirmation after validation." }
];

export function Scripts() {
  const [query, setQuery] = useState("");
  const { data: scripts } = useApiResource("/scripts", fallbackScripts);
  const filtered = useMemo(() => scripts.filter((script) => `${script.title} ${script.category} ${script.content}`.toLowerCase().includes(query.toLowerCase())), [query, scripts]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Call scripts</h2>
        <p className="mt-1 text-white/50">Sales scripts, objection handling, FAQs, and quick answers for agents.</p>
      </div>
      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-3.5 text-white/35" size={18} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm outline-none focus:border-teal-300" placeholder="Search scripts" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {filtered.map((script) => (
          <Card key={script.title}>
            <div className="mb-4 flex items-center justify-between">
              <BookOpen className="text-teal-300" size={20} />
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/60">{script.category}</span>
            </div>
            <h3 className="text-lg font-semibold">{script.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/58">{script.content}</p>
            <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-300"><MessageSquareQuote size={16} /> Use during call</button>
          </Card>
        ))}
      </div>
    </div>
  );
}
