import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface SkeletonCardProps {
  count?: number;
  className?: string;
}

export function SkeletonCard({ count = 4, className }: SkeletonCardProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={cn('card-premium p-5 space-y-3', className)}>
          <Skeleton className="h-4 w-1/3 bg-white/8" />
          <Skeleton className="h-8 w-1/2 bg-white/8" />
          <Skeleton className="h-3 w-2/3 bg-white/5" />
        </div>
      ))}
    </>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card-premium p-4 flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-xl bg-white/8" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4 bg-white/8" />
            <Skeleton className="h-3 w-1/2 bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, description, icon }: { title: string; description: string; icon: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-xs">{description}</p>
    </div>
  );
}
