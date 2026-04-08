export default function Skeleton({ className = '', variant = 'rect' }) {
  const base = 'bg-surface-300/50 animate-pulse-soft';

  const variants = {
    rect: 'rounded-lg',
    circle: 'rounded-full',
    text: 'rounded h-4',
  };

  return <div className={`${base} ${variants[variant]} ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="bg-surface-400/40 border border-surface-200/30 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-32" variant="text" />
        <Skeleton className="h-8 w-8" variant="circle" />
      </div>
      <Skeleton className="h-4 w-full" variant="text" />
      <Skeleton className="h-4 w-3/4" variant="text" />
      <div className="flex gap-3 pt-2">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-20" />
      </div>
    </div>
  );
}
