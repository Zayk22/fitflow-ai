import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { AchievementBadge } from '@/components/shared/AchievementBadge';
import { useAppStore } from '@/store/useAppStore';
import { achievementService } from '@/services/achievementService';

export default function AchievementsPage() {
  const achievements = useAppStore(s => s.achievements);

  const earned = achievementService.getEarnedAchievements();
  const locked = achievementService.getLockedAchievements();

  return (
    <div className="space-y-6 pb-6">
      <PageHeader
        title="Achievements"
        subtitle={`${earned.length} of ${achievements.length} unlocked`}
      />

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium p-5"
      >
        <div className="flex items-center gap-4 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-gold/15 flex items-center justify-center">
            <Trophy size={22} className="text-brand-gold" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {earned.length} <span className="text-muted-foreground text-lg font-normal">/ {achievements.length}</span>
            </p>
            <p className="text-xs text-muted-foreground">Achievements Earned</p>
          </div>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(earned.length / achievements.length) * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="h-full bg-brand-gold rounded-full"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {Math.round((earned.length / achievements.length) * 100)}% complete
        </p>
      </motion.div>

      {/* Earned */}
      {earned.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-gold" />
            Earned ({earned.length})
          </h2>
          <div className="space-y-3">
            {earned.map((achievement, i) => (
              <AchievementBadge key={achievement.id} achievement={achievement} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-muted-foreground/40" />
            Locked ({locked.length})
          </h2>
          <div className="space-y-3">
            {locked.map((achievement, i) => (
              <AchievementBadge key={achievement.id} achievement={achievement} index={earned.length + i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
