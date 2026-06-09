import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { CoachInsight } from '@/types';
import { Lightbulb, AlertTriangle, Trophy, Apple, Heart } from 'lucide-react';

interface CoachInsightCardProps {
  insight: CoachInsight;
  className?: string;
  index?: number;
}

const typeStyles: Record<CoachInsight['type'], { border: string; bg: string; icon: typeof Lightbulb }> = {
  tip: { border: 'border-brand-gold/20', bg: 'bg-brand-gold/8', icon: Lightbulb },
  warning: { border: 'border-orange-500/20', bg: 'bg-orange-500/8', icon: AlertTriangle },
  achievement: { border: 'border-brand-red/20', bg: 'bg-brand-red/8', icon: Trophy },
  nutrition: { border: 'border-emerald-500/20', bg: 'bg-emerald-500/8', icon: Apple },
  recovery: { border: 'border-blue-500/20', bg: 'bg-blue-500/8', icon: Heart },
};

export function CoachInsightCard({ insight, className, index = 0 }: CoachInsightCardProps) {
  const style = typeStyles[insight.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={cn(
        'card-premium p-5 border',
        style.border,
        className
      )}
    >
      <div className="flex gap-4">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl', style.bg)}>
          {insight.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-sm font-semibold text-foreground">{insight.title}</h3>
            <span className={cn(
              'text-xs px-2 py-0.5 rounded-full flex-shrink-0 font-medium',
              insight.priority === 'high' ? 'bg-brand-red/15 text-brand-red' :
              insight.priority === 'medium' ? 'bg-brand-gold/15 text-brand-gold' :
              'bg-white/8 text-muted-foreground'
            )}>
              {insight.priority}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{insight.message}</p>
        </div>
      </div>
    </motion.div>
  );
}
