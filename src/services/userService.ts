import type { User, DashboardStats } from '../types';
import { DEFAULT_USER } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const userService = {
  getUser(): User | null {
    return useAppStore.getState().user;
  },

  createUser(data: Partial<User>): User {
    const user: User = {
      id: `user_${Date.now()}`,
      name: data.name ?? 'User',
      age: data.age ?? 25,
      weight: data.weight ?? 75,
      height: data.height ?? 170,
      targetWeight: data.targetWeight ?? 70,
      fitnessGoal: data.fitnessGoal ?? 'fat_loss',
      experienceLevel: data.experienceLevel ?? 'beginner',
      gymSchedule: data.gymSchedule ?? 'morning',
      workoutSplit: data.workoutSplit ?? 'ppl',
      availableFoods: data.availableFoods ?? DEFAULT_USER.availableFoods,
      onboardingComplete: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return user;
  },

  calculateBMI(weight: number, height: number): number {
    const heightM = height / 100;
    return Math.round((weight / (heightM * heightM)) * 10) / 10;
  },

  getBMICategory(bmi: number): string {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal Weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  },

  calculateDashboardStats(user: User): DashboardStats {
    const store = useAppStore.getState();
    const bmi = userService.calculateBMI(user.weight, user.height);
    const bmiCategory = userService.getBMICategory(bmi);
    const totalToLose = user.weight - user.targetWeight;
    const logsDesc = [...store.weightLogs].sort((a, b) => b.date.localeCompare(a.date));
    const currentWeight = logsDesc[0]?.weight ?? user.weight;
    const weightLost = Math.max(0, user.weight - currentWeight);
    const goalProgress = totalToLose > 0
      ? Math.min(100, Math.round((weightLost / totalToLose) * 100))
      : 100;

    const todayCalories = store.currentMealPlan?.totalCalories ?? 0;
    const todayCardio = store.cardioSessions
      .filter(s => s.date === new Date().toISOString().split('T')[0])
      .reduce((acc, s) => acc + s.caloriesBurned, 0);

    const completedExercises = Object.values(store.exerciseCompletions).filter(Boolean).length;
    const workoutCalories = completedExercises > 0 ? completedExercises * 25 : 0;

    return {
      bmi,
      bmiCategory,
      weeklyWorkouts: 5,
      currentStreak: 14,
      goalProgress,
      caloriesConsumed: todayCalories,
      caloriesBurned: todayCardio + workoutCalories,
      caloriesTarget: 1800,
      currentWeight,
      targetWeight: user.targetWeight,
      weightLost,
    };
  },

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  },
};
