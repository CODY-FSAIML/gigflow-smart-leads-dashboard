export function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.045]">
      <div className="grid grid-cols-5 gap-4 border-b border-white/10 bg-white/[0.055] p-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-3 rounded bg-white/10 animate-pulse" />
        ))}
      </div>
      <div className="divide-y divide-white/[0.06]">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 p-4">
            <div className="h-10 rounded bg-white/10 animate-pulse" />
            <div className="h-10 rounded bg-white/[0.075] animate-pulse" />
            <div className="h-10 rounded bg-white/10 animate-pulse" />
            <div className="h-10 rounded bg-white/[0.075] animate-pulse" />
            <div className="h-10 rounded bg-white/10 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="space-y-4 rounded-lg border border-white/10 bg-white/[0.045] p-6">
      <div className="h-6 w-1/3 rounded bg-white/10 animate-pulse" />
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-4 w-full rounded bg-white/10 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
