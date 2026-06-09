import type {
  User, Meal, MealPlan, WeeklyWorkoutPlan,
  WeightLog, Achievement, CoachInsight, Food, CardioSession,
} from '../types';

// ============================================================
// DEFAULT USER
// ============================================================
export const DEFAULT_USER: User = {
  id: 'user_001',
  name: 'Chukwuemeka',
  age: 26,
  weight: 82,
  height: 178,
  targetWeight: 74,
  fitnessGoal: 'fat_loss',
  experienceLevel: 'intermediate',
  gymSchedule: 'morning',
  workoutSplit: 'ppl',
  availableFoods: ['Rice', 'Eggs', 'Chicken', 'Fish', 'Beans', 'Plantain', 'Oats', 'Groundnuts'],
  onboardingComplete: false,
  createdAt: '2025-01-01T00:00:00Z',
  updatedAt: '2025-01-01T00:00:00Z',
};

// ============================================================
// NIGERIAN FOOD DATABASE
// ============================================================
export const FOOD_DATABASE: Food[] = [
  { id: 'rice', name: 'Rice', category: 'Carbs', protein: 2.7, carbs: 28, fats: 0.3, calories: 130 },
  { id: 'beans', name: 'Beans', category: 'Protein/Carbs', protein: 9, carbs: 20, fats: 0.5, calories: 127 },
  { id: 'eggs', name: 'Eggs', category: 'Protein', protein: 13, carbs: 1.1, fats: 11, calories: 155 },
  { id: 'chicken', name: 'Chicken', category: 'Protein', protein: 31, carbs: 0, fats: 3.6, calories: 165 },
  { id: 'fish', name: 'Fish', category: 'Protein', protein: 26, carbs: 0, fats: 5, calories: 150 },
  { id: 'yam', name: 'Yam', category: 'Carbs', protein: 1.5, carbs: 28, fats: 0.2, calories: 118 },
  { id: 'plantain', name: 'Plantain', category: 'Carbs', protein: 1.3, carbs: 32, fats: 0.4, calories: 122 },
  { id: 'bread', name: 'Bread', category: 'Carbs', protein: 9, carbs: 49, fats: 3.2, calories: 265 },
  { id: 'oats', name: 'Oats', category: 'Carbs', protein: 17, carbs: 66, fats: 7, calories: 389 },
  { id: 'groundnuts', name: 'Groundnuts', category: 'Protein/Fats', protein: 26, carbs: 16, fats: 49, calories: 567 },
  { id: 'sweet_potato', name: 'Sweet Potato', category: 'Carbs', protein: 1.6, carbs: 20, fats: 0.1, calories: 86 },
  { id: 'garri', name: 'Garri', category: 'Carbs', protein: 0.5, carbs: 85, fats: 0.1, calories: 342 },
  { id: 'turkey', name: 'Turkey', category: 'Protein', protein: 29, carbs: 0, fats: 7, calories: 189 },
];

export const AVAILABLE_FOODS_LIST = FOOD_DATABASE.map(f => f.name);

// ============================================================
// MEAL PLANS
// ============================================================
const makeBreakfast = (): Meal => ({
  id: 'meal_breakfast',
  name: 'Oats & Egg Bowl',
  portionSize: '1 medium bowl + 3 eggs',
  mealType: 'breakfast',
  foods: ['Oats', 'Eggs', 'Groundnuts'],
  macros: { protein: 32, carbs: 52, fats: 18, calories: 490 },
});

const makeLunch = (): Meal => ({
  id: 'meal_lunch',
  name: 'Grilled Chicken & Rice',
  portionSize: '200g chicken + 1 cup rice',
  mealType: 'lunch',
  foods: ['Chicken', 'Rice'],
  macros: { protein: 45, carbs: 56, fats: 8, calories: 480 },
});

const makeDinner = (): Meal => ({
  id: 'meal_dinner',
  name: 'Fish & Sweet Potato',
  portionSize: '180g fish + 1 medium potato',
  mealType: 'dinner',
  foods: ['Fish', 'Sweet Potato'],
  macros: { protein: 38, carbs: 40, fats: 8, calories: 390 },
});

const makeSnack = (): Meal => ({
  id: 'meal_snack',
  name: 'Boiled Eggs & Plantain',
  portionSize: '2 eggs + 1 small plantain',
  mealType: 'post_workout',
  foods: ['Eggs', 'Plantain'],
  macros: { protein: 14, carbs: 28, fats: 10, calories: 260 },
});

const makeBeansMeal = (): Meal => ({
  id: 'meal_beans',
  name: 'Beans & Turkey',
  portionSize: '1.5 cups beans + 120g turkey',
  mealType: 'lunch',
  foods: ['Beans', 'Turkey'],
  macros: { protein: 42, carbs: 38, fats: 9, calories: 410 },
});

export const DEFAULT_MEAL_PLAN: MealPlan = {
  id: 'plan_today',
  date: new Date().toISOString().split('T')[0],
  meals: [makeBreakfast(), makeLunch(), makeDinner(), makeSnack()],
  totalCalories: 1620,
  totalProtein: 129,
  totalCarbs: 176,
  totalFats: 44,
};

export const ALT_MEAL_PLAN: MealPlan = {
  id: 'plan_alt',
  date: new Date().toISOString().split('T')[0],
  meals: [makeBreakfast(), makeBeansMeal(), makeDinner(), makeSnack()],
  totalCalories: 1550,
  totalProtein: 126,
  totalCarbs: 158,
  totalFats: 45,
};

// ============================================================
// WORKOUT DATA
// ============================================================
const makeExercise = (
  id: string, name: string, sets: number, reps: string,
  restTime: number, equipment: string, muscleGroup: string,
  alternative: string
) => ({
  id, name, sets, reps, restTime, equipment, muscleGroup,
  difficulty: 'intermediate' as const,
  alternativeExercise: alternative,
  completed: false,
});

export const WORKOUT_PLANS: WeeklyWorkoutPlan[] = [
  {
    id: 'plan_ppl_intermediate',
    split: 'ppl',
    experienceLevel: 'intermediate',
    workouts: [
      {
        id: 'w_mon',
        day: 'Mon',
        name: 'Push Day — Chest & Shoulders',
        estimatedDuration: 55,
        caloriesBurned: 320,
        difficulty: 'intermediate',
        split: 'ppl',
        isRestDay: false,
        exercises: [
          makeExercise('e1', 'Bench Press', 4, '8-10', 90, 'Barbell + Bench', 'Chest', 'Push-Ups'),
          makeExercise('e2', 'Incline Dumbbell Press', 3, '10-12', 75, 'Dumbbells + Incline Bench', 'Upper Chest', 'Incline Push-Ups'),
          makeExercise('e3', 'Overhead Press', 4, '8-10', 90, 'Barbell / Dumbbells', 'Shoulders', 'Arnold Press'),
          makeExercise('e4', 'Lateral Raises', 3, '12-15', 60, 'Dumbbells', 'Side Delts', 'Cable Lateral Raises'),
          makeExercise('e5', 'Tricep Dips', 3, '10-12', 75, 'Dip Station / Bench', 'Triceps', 'Overhead Tricep Extension'),
          makeExercise('e6', 'Cable Crossovers', 3, '12-15', 60, 'Cable Machine', 'Chest', 'Resistance Band Flyes'),
        ],
      },
      {
        id: 'w_tue',
        day: 'Tue',
        name: 'Pull Day — Back & Biceps',
        estimatedDuration: 55,
        caloriesBurned: 310,
        difficulty: 'intermediate',
        split: 'ppl',
        isRestDay: false,
        exercises: [
          makeExercise('e7', 'Pull-Ups / Lat Pulldown', 4, '8-10', 90, 'Pull-Up Bar / Cable Machine', 'Lats', 'Assisted Pull-Ups'),
          makeExercise('e8', 'Barbell Row', 4, '8-10', 90, 'Barbell', 'Back', 'Dumbbell Row'),
          makeExercise('e9', 'Seated Cable Row', 3, '10-12', 75, 'Cable Machine', 'Mid Back', 'Resistance Band Row'),
          makeExercise('e10', 'Face Pulls', 3, '15-20', 60, 'Cable Machine', 'Rear Delts', 'Band Pull Aparts'),
          makeExercise('e11', 'Barbell Bicep Curl', 3, '10-12', 75, 'Barbell', 'Biceps', 'Hammer Curls'),
          makeExercise('e12', 'Hammer Curls', 3, '12-15', 60, 'Dumbbells', 'Biceps / Brachialis', 'Cable Curls'),
        ],
      },
      {
        id: 'w_wed',
        day: 'Wed',
        name: 'Leg Day — Quads & Glutes',
        estimatedDuration: 60,
        caloriesBurned: 380,
        difficulty: 'intermediate',
        split: 'ppl',
        isRestDay: false,
        exercises: [
          makeExercise('e13', 'Barbell Squats', 4, '8-10', 120, 'Barbell + Squat Rack', 'Quads / Glutes', 'Goblet Squat'),
          makeExercise('e14', 'Romanian Deadlift', 3, '10-12', 90, 'Barbell', 'Hamstrings / Glutes', 'Stiff-Leg Deadlift'),
          makeExercise('e15', 'Leg Press', 4, '12-15', 90, 'Leg Press Machine', 'Quads', 'Hack Squat'),
          makeExercise('e16', 'Walking Lunges', 3, '12 each', 75, 'Bodyweight / Dumbbells', 'Quads / Glutes', 'Reverse Lunges'),
          makeExercise('e17', 'Leg Curls', 3, '12-15', 60, 'Leg Curl Machine', 'Hamstrings', 'Nordic Curls'),
          makeExercise('e18', 'Calf Raises', 4, '15-20', 60, 'Machine / Bodyweight', 'Calves', 'Seated Calf Raises'),
        ],
      },
      {
        id: 'w_thu',
        day: 'Thu',
        name: 'Rest Day',
        estimatedDuration: 0,
        caloriesBurned: 0,
        difficulty: 'beginner',
        split: 'ppl',
        isRestDay: true,
        exercises: [],
      },
      {
        id: 'w_fri',
        day: 'Fri',
        name: 'Push Day — Chest Focus',
        estimatedDuration: 55,
        caloriesBurned: 330,
        difficulty: 'intermediate',
        split: 'ppl',
        isRestDay: false,
        exercises: [
          makeExercise('e19', 'Flat Dumbbell Press', 4, '10-12', 90, 'Dumbbells + Bench', 'Chest', 'Machine Chest Press'),
          makeExercise('e20', 'Cable Chest Flyes', 3, '12-15', 75, 'Cable Machine', 'Chest', 'Dumbbell Flyes'),
          makeExercise('e21', 'Seated Dumbbell Press', 4, '10-12', 90, 'Dumbbells + Bench', 'Shoulders', 'Machine Press'),
          makeExercise('e22', 'Front Raises', 3, '12-15', 60, 'Dumbbells', 'Front Delts', 'Cable Front Raises'),
          makeExercise('e23', 'Tricep Pushdown', 3, '12-15', 60, 'Cable Machine', 'Triceps', 'Dips'),
          makeExercise('e24', 'Skull Crushers', 3, '10-12', 75, 'EZ Bar / Dumbbells', 'Triceps', 'Close Grip Push-Ups'),
        ],
      },
      {
        id: 'w_sat',
        day: 'Sat',
        name: 'Pull Day — Back Focus',
        estimatedDuration: 55,
        caloriesBurned: 305,
        difficulty: 'intermediate',
        split: 'ppl',
        isRestDay: false,
        exercises: [
          makeExercise('e25', 'Deadlift', 4, '6-8', 120, 'Barbell', 'Full Back / Posterior Chain', 'Trap Bar Deadlift'),
          makeExercise('e26', 'Single Arm Dumbbell Row', 3, '10-12', 75, 'Dumbbell + Bench', 'Lats / Mid Back', 'Machine Row'),
          makeExercise('e27', 'Chest-Supported Row', 3, '10-12', 75, 'Incline Bench + Dumbbells', 'Upper Back', 'T-Bar Row'),
          makeExercise('e28', 'Reverse Flyes', 3, '15-20', 60, 'Dumbbells / Cable', 'Rear Delts', 'Face Pulls'),
          makeExercise('e29', 'Concentration Curls', 3, '12-15', 60, 'Dumbbell', 'Biceps', 'Preacher Curls'),
          makeExercise('e30', 'Cable Curls', 3, '12-15', 60, 'Cable Machine', 'Biceps', 'Barbell Curl'),
        ],
      },
      {
        id: 'w_sun',
        day: 'Sun',
        name: 'Active Recovery',
        estimatedDuration: 30,
        caloriesBurned: 150,
        difficulty: 'beginner',
        split: 'ppl',
        isRestDay: true,
        exercises: [],
      },
    ],
  },
];

// ============================================================
// WEIGHT LOGS (8 weeks of data)
// ============================================================
const generateWeightHistory = (): WeightLog[] => {
  const base = 82;
  const weeks = 8;
  const logs: WeightLog[] = [];
  for (let i = weeks; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i * 7);
    const variation = (Math.random() - 0.55) * 0.8; // slight downward trend
    const weight = Math.round((base - (weeks - i) * 0.4 + variation) * 10) / 10;
    logs.push({
      id: `wl_${i}`,
      date: date.toISOString().split('T')[0],
      weight: Math.max(weight, 74),
    });
  }
  return logs;
};

export const WEIGHT_LOGS: WeightLog[] = generateWeightHistory();

// ============================================================
// ACHIEVEMENTS
// ============================================================
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_workout',
    title: 'First Rep',
    description: 'Completed your very first workout',
    icon: '💪',
    earned: true,
    earnedAt: '2025-01-15T10:00:00Z',
  },
  {
    id: 'first_weight_log',
    title: 'Tracked & Measured',
    description: 'Logged your weight for the first time',
    icon: '⚖️',
    earned: true,
    earnedAt: '2025-01-15T11:00:00Z',
  },
  {
    id: 'streak_7',
    title: '7-Day Warrior',
    description: 'Maintained a 7-day workout streak',
    icon: '🔥',
    earned: true,
    earnedAt: '2025-01-22T09:00:00Z',
  },
  {
    id: 'meal_planner',
    title: 'Meal Maestro',
    description: 'Followed your meal plan for 5 consecutive days',
    icon: '🍽️',
    earned: true,
    earnedAt: '2025-01-20T08:00:00Z',
  },
  {
    id: 'streak_30',
    title: '30-Day Legend',
    description: 'Maintained a 30-day workout streak',
    icon: '⚡',
    earned: false,
    progress: 14,
    maxProgress: 30,
  },
  {
    id: 'workouts_100',
    title: 'Centurion',
    description: 'Completed 100 workouts total',
    icon: '🏆',
    earned: false,
    progress: 34,
    maxProgress: 100,
  },
  {
    id: 'goal_reached',
    title: 'Goal Crusher',
    description: 'Reached your target weight',
    icon: '🎯',
    earned: false,
    progress: 62,
    maxProgress: 100,
  },
  {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Completed 10 morning workouts',
    icon: '🌅',
    earned: false,
    progress: 7,
    maxProgress: 10,
  },
  {
    id: 'consistency_king',
    title: 'Consistency King',
    description: 'Worked out 4+ days for 4 consecutive weeks',
    icon: '👑',
    earned: false,
    progress: 2,
    maxProgress: 4,
  },
  {
    id: 'protein_warrior',
    title: 'Protein Warrior',
    description: 'Hit your protein target 14 days in a row',
    icon: '🥩',
    earned: false,
    progress: 9,
    maxProgress: 14,
  },
];

// ============================================================
// AI COACH INSIGHTS
// ============================================================
export const COACH_INSIGHTS: CoachInsight[] = [
  {
    id: 'insight_1',
    type: 'achievement',
    title: 'Outstanding Consistency!',
    message: 'You\'ve completed 5 out of 6 workouts this week. Your consistency is in the top 15% of FitFlow users. Keep pushing!',
    priority: 'high',
    icon: '🏆',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'insight_2',
    type: 'nutrition',
    title: 'Boost Your Protein',
    message: 'Your average daily protein intake is 112g, but your target is 145g. Consider adding an extra serving of chicken or beans to lunch to bridge the gap.',
    priority: 'high',
    icon: '🥩',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'insight_3',
    type: 'tip',
    title: 'Great Progress on Weight Goal',
    message: 'You\'ve lost 3.2kg since starting — 40% of the way to your goal. At your current pace, you\'ll reach your target in approximately 6 weeks.',
    priority: 'medium',
    icon: '📈',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'insight_4',
    type: 'recovery',
    title: 'Consider Adding Cardio',
    message: 'Your workout data shows no cardio sessions this week. Adding just 20 minutes of steady-state cardio twice a week could accelerate your fat loss by up to 15%.',
    priority: 'medium',
    icon: '🫀',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'insight_5',
    type: 'tip',
    title: 'Hydration Reminder',
    message: 'High-protein diets require increased water intake. Aim for at least 3 litres of water daily to support muscle recovery and fat metabolism.',
    priority: 'low',
    icon: '💧',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'insight_6',
    type: 'warning',
    title: 'Sleep & Recovery',
    message: 'Recovery is where muscles are built. Aim for 7-9 hours of quality sleep per night. Poor sleep can increase cortisol, which works against your fat loss goals.',
    priority: 'medium',
    icon: '😴',
    createdAt: new Date().toISOString(),
  },
];

// ============================================================
// CARDIO SESSIONS
// ============================================================
export const CARDIO_SESSIONS: CardioSession[] = [
  {
    id: 'cardio_1',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    type: 'treadmill',
    duration: 25,
    caloriesBurned: 220,
    distance: 3.2,
  },
  {
    id: 'cardio_2',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    type: 'bicycle',
    duration: 30,
    caloriesBurned: 260,
  },
];

// ============================================================
// CALORIE BURN RATES (calories per minute by cardio type & weight)
// ============================================================
export const CARDIO_CALORIE_RATES: Record<string, number> = {
  treadmill: 9.5,
  stairmaster: 11,
  bicycle: 8.5,
};
