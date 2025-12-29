export default function Button({
  variant = "primary",
  className = "",
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed";

  const styles =
    variant === "secondary"
      ? "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
      : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-md hover:-translate-y-0.5";

  return <button className={`${base} ${styles} ${className}`} {...rest} />;
}
