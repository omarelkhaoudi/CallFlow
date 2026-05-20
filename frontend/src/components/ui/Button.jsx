export function Button({ children, className = "", variant = "primary", ...props }) {
  const variants = {
    primary: "bg-teal-300 text-ink hover:bg-teal-200",
    ghost: "border border-white/10 bg-white/5 text-white hover:bg-white/10",
    danger: "bg-rose-500 text-white hover:bg-rose-400"
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
