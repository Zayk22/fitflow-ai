import type { MealPlan, Meal } from '../types';
import { DEFAULT_MEAL_PLAN, ALT_MEAL_PLAN, FOOD_DATABASE } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const mealService = {
  getCurrentMealPlan(): MealPlan {
    return useAppStore.getState().currentMealPlan ?? DEFAULT_MEAL_PLAN;
  },

  getMealPlans(): MealPlan[] {
    const plans = useAppStore.getState().mealPlans;
    return plans.length > 0 ? plans : [DEFAULT_MEAL_PLAN];
  },

  regenerateMealPlan(availableFoods: string[]): MealPlan {
    // Mock logic: rotate between plans based on available foods
    const hasChicken = availableFoods.includes('Chicken');
    const plan = hasChicken ? DEFAULT_MEAL_PLAN : ALT_MEAL_PLAN;
    return {
      ...plan,
      id: `plan_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
  },

  getMealTypeLabel(type: Meal['mealType']): string {
    const labels: Record<Meal['mealType'], string> = {
      breakfast: 'Breakfast',
      lunch: 'Lunch',
      dinner: 'Dinner',
      snack: 'Snack',
      post_workout: 'Post Workout',
    };
    return labels[type];
  },

  getTotalMacros(plan: MealPlan) {
    return {
      calories: plan.totalCalories,
      protein: plan.totalProtein,
      carbs: plan.totalCarbs,
      fats: plan.totalFats,
    };
  },

  getFoodByName(name: string) {
    return FOOD_DATABASE.find(f => f.name.toLowerCase() === name.toLowerCase());
  },
};
