import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  accentColor?: 'red' | 'gold' | 'emerald' | 'blue';
  className?: string;
  index?: number;
}

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
};

const trendColors = {
  up: 'text-emerald-400',
  down: 'text-brand-red',
  stable: 'text-muted-foreground',
};

const accentStyles: Record<string, string> = {
  red: 'border-brand-red/20 [&_.accent-dot]:bg-brand-red',
  gold: 'border-brand-gold/20 [&_.accent-dot]:bg-brand-gold',
  emerald: 'border-emerald-500/20 [&_.accent-dot]:bg-emerald-400',
  blue: 'border-blue-500/20 [&_.accent-dot]:bg-blue-400',
};

export function MetricCard({
  title, value, unit, subtitle, icon, trend, trendValue, accentColor = 'red', className, index = 0,
}: MetricCardProps) {
  const TrendIcon = trend ? trendIcons[trend] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={cn(
        'card-premium p-5 relative overflow-hidden',
        accentStyles[accentColor],
        className
      )}
    >
      {/* Top accent line */}
      <div className={cn(
        'absolute top-0 left-0 right-0 h-0.5',
        accentColor === 'red' ? 'progress-gradient' :
        accentColor === 'gold' ? 'bg-brand-gold' :
        accentColor === 'emerald' ? 'bg-emerald-400' : 'bg-blue-400'
      )} />

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {value}
            </span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
          {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
          {trend && TrendIcon && (
            <div className={cn('flex items-center gap-1 mt-2', trendColors[trend])}>
              <TrendIcon size={12} />
              <span className="text-xs font-medium">{trendValue}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 ml-3">
            {icon}
          </div>
        )}
      </div>

      {/* Subtle background glow */}
      <div className={cn(
        'absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-5 blur-xl',
        accentColor === 'red' ? 'bg-brand-red' :
        accentColor === 'gold' ? 'bg-brand-gold' :
        accentColor === 'emerald' ? 'bg-emerald-400' : 'bg-blue-400'
      )} />
    </motion.div>
  );
}
