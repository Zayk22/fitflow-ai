import type { WeeklyWorkoutPlan, Workout, Exercise } from '../types';
import { WORKOUT_PLANS } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const workoutService = {
  getWeeklyPlan(): WeeklyWorkoutPlan {
    const store = useAppStore.getState();
    const user = store.user;
    const plans = store.workoutPlans.length > 0 ? store.workoutPlans : WORKOUT_PLANS;

    if (user) {
      const match = plans.find(
        p => p.experienceLevel === user.experienceLevel && p.split === user.workoutSplit
      );
      return match ?? plans[0];
    }
    return plans[0];
  },

  getWorkoutForDay(day: Workout['day']): Workout | undefined {
    const plan = workoutService.getWeeklyPlan();
    return plan.workouts.find(w => w.day === day);
  },

  getTodaysWorkout(): Workout | undefined {
    const days: Workout['day'][] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = days[new Date().getDay()];
    return workoutService.getWorkoutForDay(today);
  },

  getCompletionRate(exercises: Exercise[]): number {
    if (exercises.length === 0) return 0;
    const completions = useAppStore.getState().exerciseCompletions;
    const completed = exercises.filter(e => completions[e.id]).length;
    return Math.round((completed / exercises.length) * 100);
  },

  isExerciseComplete(exerciseId: string): boolean {
    return !!useAppStore.getState().exerciseCompletions[exerciseId];
  },

  getDifficultyColor(difficulty: Exercise['difficulty']): string {
    const colors = {
      beginner: 'text-emerald-400',
      intermediate: 'text-brand-gold',
      advanced: 'text-brand-red',
    };
    return colors[difficulty];
  },
};
