export default function Loading({ label = 'Loading page...' }) {
  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center gap-3 text-ink-muted">
      <div className="w-10 h-10 rounded-full border-4 border-navy/15 border-t-emerald animate-spin" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
