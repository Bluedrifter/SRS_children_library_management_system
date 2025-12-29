export default function StatCard({ title, value, helper }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md transition">
      <p className="text-xs font-medium uppercase text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      {helper && (
        <p className="mt-1 text-xs text-slate-500">{helper}</p>
      )}
    </div>
  );
}
