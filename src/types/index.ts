// ============================================================
// FitFlow AI — TypeScript Type Definitions
// ============================================================

export type FitnessGoal = 'fat_loss' | 'muscle_gain' | 'recomposition';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type GymSchedule = 'morning' | 'afternoon' | 'evening';
export type WorkoutSplit = 'ppl' | 'upper_lower' | 'full_body' | 'bro_split';
export type OnboardingStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface User {
  id: string;
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  targetWeight: number; // kg
  fitnessGoal: FitnessGoal;
  experienceLevel: ExperienceLevel;
  gymSchedule: GymSchedule;
  workoutSplit: WorkoutSplit;
  availableFoods: string[];
  onboardingComplete: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MacroNutrients {
  protein: number; // grams
  carbs: number; // grams
  fats: number; // grams
  calories: number;
}

export interface Meal {
  id: string;
  name: string;
  portionSize: string;
  macros: MacroNutrients;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'post_workout';
  foods: string[];
  image?: string;
}

export interface MealPlan {
  id: string;
  date: string;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string; // e.g. "8-12" or "15"
  restTime: number; // seconds
  equipment: string;
  muscleGroup: string;
  difficulty: ExperienceLevel;
  alternativeExercise: string;
  completed: boolean;
  videoUrl?: string;
  notes?: string;
}

export interface Workout {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  name: string;
  exercises: Exercise[];
  estimatedDuration: number; // minutes
  caloriesBurned: number;
  difficulty: ExperienceLevel;
  split: WorkoutSplit;
  isRestDay: boolean;
}

export interface WeeklyWorkoutPlan {
  id: string;
  split: WorkoutSplit;
  experienceLevel: ExperienceLevel;
  workouts: Workout[];
}

export interface WeightLog {
  id: string;
  date: string;
  weight: number; // kg
  notes?: string;
}

export type CardioType = 'treadmill' | 'stairmaster' | 'bicycle';

export interface CardioSession {
  id: string;
  date: string;
  type: CardioType;
  duration: number; // minutes
  caloriesBurned: number;
  distance?: number; // km
}

export interface DashboardStats {
  bmi: number;
  bmiCategory: string;
  weeklyWorkouts: number;
  currentStreak: number;
  goalProgress: number; // percentage 0-100
  caloriesConsumed: number;
  caloriesBurned: number;
  caloriesTarget: number;
  currentWeight: number;
  targetWeight: number;
  weightLost: number;
}

export type AchievementId =
  | 'first_workout'
  | 'first_weight_log'
  | 'streak_7'
  | 'streak_30'
  | 'workouts_100'
  | 'goal_reached'
  | 'meal_planner'
  | 'early_bird'
  | 'consistency_king'
  | 'protein_warrior';

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon: string; // emoji or icon name
  earned: boolean;
  earnedAt?: string;
  progress?: number; // 0-100 for locked achievements
  maxProgress?: number;
}

export interface CoachInsight {
  id: string;
  type: 'tip' | 'warning' | 'achievement' | 'nutrition' | 'recovery';
  title: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  icon: string;
  createdAt: string;
}

export interface ProgressPhoto {
  id: string;
  date: string;
  angle: 'front' | 'side' | 'back';
  dataUrl: string; // base64 or blob URL
  notes?: string;
}

export interface OnboardingState {
  currentStep: OnboardingStep;
  formData: Partial<User>;
}

export interface AppState {
  user: User | null;
  onboarding: OnboardingState;
  mealPlans: MealPlan[];
  currentMealPlan: MealPlan | null;
  workoutPlans: WeeklyWorkoutPlan[];
  weightLogs: WeightLog[];
  cardioSessions: CardioSession[];
  achievements: Achievement[];
  insights: CoachInsight[];
  progressPhotos: ProgressPhoto[];
  exerciseCompletions: Record<string, boolean>; // exerciseId -> completed
  dashboardStats: DashboardStats | null;
}

export interface Food {
  id: string;
  name: string;
  category: string;
  protein: number; // per 100g
  carbs: number;
  fats: number;
  calories: number;
}
