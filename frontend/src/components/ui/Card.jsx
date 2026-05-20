import { motion } from "framer-motion";

export function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-white/10 hover:shadow-card ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function StatCard({ icon: Icon, label, value, trend, tone = "text-teal-400" }) {
  return (
    <Card className="group relative overflow-hidden">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-current opacity-[0.03] transition-transform duration-500 group-hover:scale-150" style={{ color: tone.replace('text-', '') }}></div>
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium tracking-wide text-white/50">{label}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">{value}</h3>
          {trend && (
            <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-emerald-400/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 animate-pulse"></span>
              {trend}
            </p>
          )}
        </div>
        <div className={`rounded-xl border border-white/5 bg-white/5 p-3.5 shadow-inner transition-transform duration-300 group-hover:-translate-y-1 ${tone}`}>
          <Icon size={22} />
        </div>
      </div>
    </Card>
  );
}
