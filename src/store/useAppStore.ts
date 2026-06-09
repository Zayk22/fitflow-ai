import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppState, User, MealPlan, Meal, WeightLog,
  CardioSession, ProgressPhoto,
  CoachInsight, WeeklyWorkoutPlan,
} from '../types';
import {
  DEFAULT_MEAL_PLAN, WEIGHT_LOGS,
  ACHIEVEMENTS, COACH_INSIGHTS, CARDIO_SESSIONS, WORKOUT_PLANS,
} from '../data/mockData';

interface AppStore extends AppState {
  // User actions
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  completeOnboarding: (user: User) => void;

  // Onboarding actions
  setOnboardingStep: (step: number) => void;
  updateOnboardingData: (data: Partial<User>) => void;

  // Meal actions
  setCurrentMealPlan: (plan: MealPlan) => void;
  updateMeal: (mealId: string, updates: Partial<Meal>) => void;
  addMealPlan: (plan: MealPlan) => void;

  // Workout actions
  toggleExerciseComplete: (exerciseId: string) => void;
  resetDayCompletions: (exerciseIds: string[]) => void;
  setWorkoutPlans: (plans: WeeklyWorkoutPlan[]) => void;

  // Weight actions
  addWeightLog: (log: WeightLog) => void;
  removeWeightLog: (logId: string) => void;

  // Cardio actions
  addCardioSession: (session: CardioSession) => void;

  // Achievement actions
  unlockAchievement: (achievementId: string) => void;
  updateAchievementProgress: (achievementId: string, progress: number) => void;

  // Progress photo actions
  addProgressPhoto: (photo: ProgressPhoto) => void;
  removeProgressPhoto: (photoId: string) => void;

  // Insights
  setInsights: (insights: CoachInsight[]) => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      onboarding: {
        currentStep: 1,
        formData: {},
      },
      mealPlans: [DEFAULT_MEAL_PLAN],
      currentMealPlan: DEFAULT_MEAL_PLAN,
      workoutPlans: WORKOUT_PLANS,
      weightLogs: WEIGHT_LOGS,
      cardioSessions: CARDIO_SESSIONS,
      achievements: ACHIEVEMENTS,
      insights: COACH_INSIGHTS,
      progressPhotos: [],
      exerciseCompletions: {},
      dashboardStats: null,

      // User
      setUser: (user) => set({ user }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates, updatedAt: new Date().toISOString() } : null,
      })),
      completeOnboarding: (user) => set({
        user: { ...user, onboardingComplete: true },
        onboarding: { currentStep: 1, formData: {} },
      }),

      // Onboarding
      setOnboardingStep: (step) => set((state) => ({
        onboarding: { ...state.onboarding, currentStep: step as AppState['onboarding']['currentStep'] },
      })),
      updateOnboardingData: (data) => set((state) => ({
        onboarding: { ...state.onboarding, formData: { ...state.onboarding.formData, ...data } },
      })),

      // Meals
      setCurrentMealPlan: (plan) => set({ currentMealPlan: plan }),
      updateMeal: (mealId, updates) => set((state) => {
        const plan = state.currentMealPlan;
        if (!plan) return state;
        const meals = plan.meals.map(m => m.id === mealId ? { ...m, ...updates } : m);
        const total = meals.reduce((acc, m) => ({
          calories: acc.calories + m.macros.calories,
          protein: acc.protein + m.macros.protein,
          carbs: acc.carbs + m.macros.carbs,
          fats: acc.fats + m.macros.fats,
        }), { calories: 0, protein: 0, carbs: 0, fats: 0 });
        const updatedPlan = { ...plan, meals, totalCalories: total.calories, totalProtein: total.protein, totalCarbs: total.carbs, totalFats: total.fats };
        return { currentMealPlan: updatedPlan };
      }),
      addMealPlan: (plan) => set((state) => ({
        mealPlans: [...state.mealPlans, plan],
        currentMealPlan: plan,
      })),

      // Workouts
      toggleExerciseComplete: (exerciseId) => set((state) => ({
        exerciseCompletions: {
          ...state.exerciseCompletions,
          [exerciseId]: !state.exerciseCompletions[exerciseId],
        },
      })),
      resetDayCompletions: (exerciseIds) => set((state) => {
        const updated = { ...state.exerciseCompletions };
        exerciseIds.forEach(id => { updated[id] = false; });
        return { exerciseCompletions: updated };
      }),
      setWorkoutPlans: (plans) => set({ workoutPlans: plans }),

      // Weight
      addWeightLog: (log) => set((state) => ({
        weightLogs: [...state.weightLogs, log].sort((a, b) => a.date.localeCompare(b.date)),
      })),
      removeWeightLog: (logId) => set((state) => ({
        weightLogs: state.weightLogs.filter(l => l.id !== logId),
      })),

      // Cardio
      addCardioSession: (session) => set((state) => ({
        cardioSessions: [...state.cardioSessions, session],
      })),

      // Achievements
      unlockAchievement: (achievementId) => set((state) => ({
        achievements: state.achievements.map(a =>
          a.id === achievementId
            ? { ...a, earned: true, earnedAt: new Date().toISOString(), progress: a.maxProgress }
            : a
        ),
      })),
      updateAchievementProgress: (achievementId, progress) => set((state) => ({
        achievements: state.achievements.map(a =>
          a.id === achievementId ? { ...a, progress } : a
        ),
      })),

      // Progress photos
      addProgressPhoto: (photo) => set((state) => ({
        progressPhotos: [...state.progressPhotos, photo],
      })),
      removeProgressPhoto: (photoId) => set((state) => ({
        progressPhotos: state.progressPhotos.filter(p => p.id !== photoId),
      })),

      // Insights
      setInsights: (insights) => set({ insights }),
    }),
    {
      name: 'fitflow-ai-store',
      partialize: (state) => ({
        user: state.user,
        exerciseCompletions: state.exerciseCompletions,
        weightLogs: state.weightLogs,
        cardioSessions: state.cardioSessions,
        achievements: state.achievements,
        progressPhotos: state.progressPhotos,
        currentMealPlan: state.currentMealPlan,
      }),
    }
  )
);
