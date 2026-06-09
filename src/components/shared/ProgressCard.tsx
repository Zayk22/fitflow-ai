import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressCardProps {
  title: string;
  current: number;
  target: number;
  unit?: string;
  percentage?: number;
  subtitle?: string;
  showLabels?: boolean;
  className?: string;
  accentColor?: 'red' | 'gold';
  index?: number;
}

export function ProgressCard({
  title, current, target, unit = 'kg', percentage, subtitle, showLabels = true, className, accentColor = 'red', index = 0,
}: ProgressCardProps) {
  const pct = percentage ?? Math.min(100, Math.round(Math.abs((current - target) / (current - target + 0.001)) * 100));
  const displayPct = Math.max(0, Math.min(100, pct));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={cn('card-premium p-5', className)}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <span className={cn(
          'text-sm font-bold',
          accentColor === 'red' ? 'text-brand-red' : 'text-brand-gold'
        )}>
          {displayPct}%
        </span>
      </div>

      {subtitle && <p className="text-xs text-muted-foreground mb-3">{subtitle}</p>}

      {/* Progress bar */}
      <div className="relative h-2 bg-white/5 rounded-full overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${displayPct}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
          className={cn(
            'h-full rounded-full',
            accentColor === 'red' ? 'progress-gradient' : 'bg-brand-gold'
          )}
        />
        {/* Shimmer effect */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 1 }}
          className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />
      </div>

      {showLabels && (
        <div className="flex justify-between text-xs">
          <span className="text-foreground font-medium">{current}{unit}</span>
          <span className="text-muted-foreground">Goal: {target}{unit}</span>
        </div>
      )}
    </motion.div>
  );
}
