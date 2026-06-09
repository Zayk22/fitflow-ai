import type { Achievement } from '../types';
import { useAppStore } from '../store/useAppStore';

export const achievementService = {
  getAchievements(): Achievement[] {
    return useAppStore.getState().achievements;
  },

  getEarnedAchievements(): Achievement[] {
    return achievementService.getAchievements().filter(a => a.earned);
  },

  getLockedAchievements(): Achievement[] {
    return achievementService.getAchievements().filter(a => !a.earned);
  },

  getProgressPercentage(achievement: Achievement): number {
    if (achievement.earned) return 100;
    if (achievement.progress === undefined || achievement.maxProgress === undefined) return 0;
    return Math.round((achievement.progress / achievement.maxProgress) * 100);
  },

  checkAndUnlock(): void {
    const store = useAppStore.getState();
    const completions = store.exerciseCompletions;
    const hasCompleted = Object.values(completions).some(Boolean);

    if (hasCompleted) {
      const firstWorkout = store.achievements.find(a => a.id === 'first_workout');
      if (firstWorkout && !firstWorkout.earned) {
        store.unlockAchievement('first_workout');
      }
    }

    if (store.weightLogs.length > 0) {
      const firstLog = store.achievements.find(a => a.id === 'first_weight_log');
      if (firstLog && !firstLog.earned) {
        store.unlockAchievement('first_weight_log');
      }
    }
  },
};
