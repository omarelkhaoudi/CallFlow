import { forwardRef } from "react";

export const Field = forwardRef(function Field({ label, error, className = "", ...props }, ref) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm text-white/65">{label}</span>
      <input
        ref={ref}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/30 focus:border-teal-300"
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-rose-300">{error}</span>}
    </label>
  );
});

export const Select = forwardRef(function Select({ label, children, className = "", ...props }, ref) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm text-white/65">{label}</span>
      <select ref={ref} className="w-full rounded-xl border border-white/10 bg-[#11151f] px-4 py-3 text-sm outline-none focus:border-teal-300" {...props}>
        {children}
      </select>
    </label>
  );
});
