import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Achievement } from '@/types';
import { Lock } from 'lucide-react';

interface AchievementBadgeProps {
  achievement: Achievement;
  className?: string;
  index?: number;
  showProgress?: boolean;
}

export function AchievementBadge({ achievement, className, index = 0, showProgress = true }: AchievementBadgeProps) {
  const progress = achievement.maxProgress
    ? Math.round(((achievement.progress ?? 0) / achievement.maxProgress) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
      whileHover={{ scale: 1.03, transition: { duration: 0.15 } }}
      className={cn(
        'card-premium p-4 relative overflow-hidden',
        achievement.earned
          ? 'border-brand-gold/25'
          : 'border-white/5 opacity-70',
        className
      )}
    >
      {/* Earned glow */}
      {achievement.earned && (
        <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-brand-gold/10 blur-xl" />
      )}

      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={cn(
          'w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 relative',
          achievement.earned ? 'bg-brand-gold/15' : 'bg-white/5'
        )}>
          {achievement.earned ? achievement.icon : <Lock size={18} className="text-muted-foreground" />}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className={cn(
            'text-sm font-semibold mb-0.5',
            achievement.earned ? 'text-foreground' : 'text-muted-foreground'
          )}>
            {achievement.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">{achievement.description}</p>

          {/* Progress bar for locked achievements */}
          {!achievement.earned && showProgress && achievement.maxProgress && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>{achievement.progress ?? 0} / {achievement.maxProgress}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.07 + 0.3 }}
                  className="h-full bg-brand-gold/60 rounded-full"
                />
              </div>
            </div>
          )}

          {/* Earned date */}
          {achievement.earned && achievement.earnedAt && (
            <p className="text-xs text-brand-gold mt-1 font-medium">
              Earned {new Date(achievement.earnedAt).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
