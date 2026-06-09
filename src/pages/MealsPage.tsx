import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X, RefreshCw, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/PageHeader';
import { CustomModal } from '@/components/shared/CustomModal';
import { useAppStore } from '@/store/useAppStore';
import { mealService } from '@/services/mealService';
import { AVAILABLE_FOODS_LIST } from '@/data/mockData';
import { cn } from '@/lib/utils';
import type { Meal } from '@/types';

const mealTypeOrder: Meal['mealType'][] = ['breakfast', 'lunch', 'dinner', 'post_workout', 'snack'];

const macroColors = {
  protein: 'text-emerald-400',
  carbs: 'text-blue-400',
  fats: 'text-brand-gold',
  calories: 'text-brand-red',
};

function MacroPill({ label, value, unit = 'g', color }: { label: string; value: number; unit?: string; color: string }) {
  return (
    <div className="text-center">
      <p className={cn('text-sm font-bold', color)}>{value}{unit}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function MealCard({ meal, onEdit }: { meal: Meal; onEdit: () => void }) {
  const typeLabel = mealService.getMealTypeLabel(meal.mealType);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium p-5"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-xs font-medium text-primary uppercase tracking-wider">{typeLabel}</span>
          <h3 className="text-base font-semibold text-foreground mt-0.5" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {meal.name}
          </h3>
          <p className="text-xs text-muted-foreground">{meal.portionSize}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onEdit}
          className="h-7 w-7 text-muted-foreground hover:text-foreground rounded-lg"
        >
          <Pencil size={13} />
        </Button>
      </div>

      {/* Macros */}
      <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/5">
        <MacroPill label="Protein" value={meal.macros.protein} color={macroColors.protein} />
        <MacroPill label="Carbs" value={meal.macros.carbs} color={macroColors.carbs} />
        <MacroPill label="Fats" value={meal.macros.fats} color={macroColors.fats} />
        <MacroPill label="Calories" value={meal.macros.calories} unit="kcal" color={macroColors.calories} />
      </div>

      {/* Foods */}
      <div className="flex flex-wrap gap-1 mt-3">
        {meal.foods.map(food => (
          <span key={food} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground">
            {food}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function MealsPage() {
  const user = useAppStore(s => s.user);
  const currentMealPlan = useAppStore(s => s.currentMealPlan);
  const { updateMeal, setCurrentMealPlan } = useAppStore();

  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);
  const [editName, setEditName] = useState('');
  const [editPortion, setEditPortion] = useState('');
  const [showFoodsModal, setShowFoodsModal] = useState(false);
  const [customFood, setCustomFood] = useState('');
  const [userFoods, setUserFoods] = useState<string[]>(user?.availableFoods ?? AVAILABLE_FOODS_LIST);

  const plan = currentMealPlan ?? mealService.getCurrentMealPlan();

  const orderedMeals = [...plan.meals].sort(
    (a, b) => mealTypeOrder.indexOf(a.mealType) - mealTypeOrder.indexOf(b.mealType)
  );

  const openEdit = (meal: Meal) => {
    setEditingMeal(meal);
    setEditName(meal.name);
    setEditPortion(meal.portionSize);
  };

  const saveEdit = () => {
    if (!editingMeal) return;
    updateMeal(editingMeal.id, { name: editName, portionSize: editPortion });
    setEditingMeal(null);
  };

  const regeneratePlan = () => {
    const newPlan = mealService.regenerateMealPlan(userFoods);
    setCurrentMealPlan(newPlan);
  };

  const addCustomFood = () => {
    const t = customFood.trim();
    if (t && !userFoods.includes(t)) {
      setUserFoods(prev => [...prev, t]);
      setCustomFood('');
    }
  };

  const removeFood = (food: string) => setUserFoods(prev => prev.filter(f => f !== food));

  const toggleListFood = (food: string) => {
    setUserFoods(prev => prev.includes(food) ? prev.filter(f => f !== food) : [...prev, food]);
  };

  return (
    <div className="space-y-6 pb-6">
      <PageHeader
        title="Meal Planner"
        subtitle="Today's personalized nutrition plan"
        action={
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFoodsModal(true)}
              className="border-white/10 bg-white/5 text-sm text-foreground hover:bg-white/10 h-8"
            >
              My Foods
            </Button>
            <Button
              size="sm"
              onClick={regeneratePlan}
              className="bg-primary/15 text-primary border border-primary/20 hover:bg-primary/25 h-8 gap-1"
            >
              <RefreshCw size={13} />
              Regenerate
            </Button>
          </div>
        }
      />

      {/* Daily Summary */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium p-5"
      >
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Daily Totals</h3>
        <div className="grid grid-cols-4 gap-3">
          <MacroPill label="Calories" value={plan.totalCalories} unit="kcal" color="text-brand-red" />
          <MacroPill label="Protein" value={plan.totalProtein} color="text-emerald-400" />
          <MacroPill label="Carbs" value={plan.totalCarbs} color="text-blue-400" />
          <MacroPill label="Fats" value={plan.totalFats} color="text-brand-gold" />
        </div>
        {/* Macro bars */}
        <div className="mt-4 space-y-2">
          {[
            { label: 'Protein', value: plan.totalProtein, max: 180, color: 'bg-emerald-400' },
            { label: 'Carbs', value: plan.totalCarbs, max: 250, color: 'bg-blue-400' },
            { label: 'Fats', value: plan.totalFats, max: 80, color: 'bg-brand-gold' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-14">{item.label}</span>
              <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (item.value / item.max) * 100)}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                  className={cn('h-full rounded-full', item.color)}
                />
              </div>
              <span className="text-xs text-muted-foreground w-16 text-right">{item.value}g / {item.max}g</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Meals */}
      <div className="space-y-4">
        {orderedMeals.map((meal, i) => (
          <motion.div
            key={meal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <MealCard meal={meal} onEdit={() => openEdit(meal)} />
          </motion.div>
        ))}
      </div>

      {/* Edit Meal Modal */}
      <CustomModal
        isOpen={!!editingMeal}
        onClose={() => setEditingMeal(null)}
        title="Edit Meal"
        footer={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setEditingMeal(null)} className="flex-1 border-white/10 bg-white/5">Cancel</Button>
            <Button onClick={saveEdit} className="flex-1 bg-primary text-primary-foreground">Save Changes</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Meal Name</label>
            <Input value={editName} onChange={e => setEditName(e.target.value)} className="bg-white/5 border-white/10 text-foreground" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Portion Size</label>
            <Input value={editPortion} onChange={e => setEditPortion(e.target.value)} className="bg-white/5 border-white/10 text-foreground" />
          </div>
          {editingMeal && (
            <div className="pt-2 border-t border-white/5">
              <p className="text-xs text-muted-foreground mb-2">Current Macros</p>
              <div className="grid grid-cols-4 gap-2">
                <MacroPill label="Protein" value={editingMeal.macros.protein} color="text-emerald-400" />
                <MacroPill label="Carbs" value={editingMeal.macros.carbs} color="text-blue-400" />
                <MacroPill label="Fats" value={editingMeal.macros.fats} color="text-brand-gold" />
                <MacroPill label="kcal" value={editingMeal.macros.calories} unit="" color="text-brand-red" />
              </div>
            </div>
          )}
        </div>
      </CustomModal>

      {/* My Foods Modal */}
      <CustomModal
        isOpen={showFoodsModal}
        onClose={() => setShowFoodsModal(false)}
        title="My Available Foods"
        size="lg"
        footer={
          <div className="flex gap-2">
            <Button onClick={regeneratePlan} className="w-full bg-primary text-primary-foreground gap-2">
              <RefreshCw size={14} />
              Regenerate Plan
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={customFood}
              onChange={e => setCustomFood(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addCustomFood()}
              placeholder="Add custom food..."
              className="bg-white/5 border-white/10 text-foreground"
            />
            <Button onClick={addCustomFood} size="icon" variant="outline" className="border-white/10 bg-white/5">
              <Plus size={15} />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto scrollbar-thin">
            {AVAILABLE_FOODS_LIST.map(food => (
              <button
                key={food}
                onClick={() => toggleListFood(food)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-150',
                  userFoods.includes(food)
                    ? 'bg-primary/15 border-primary/30 text-primary'
                    : 'bg-white/5 border-white/8 text-muted-foreground hover:border-white/20'
                )}
              >
                {food}
              </button>
            ))}
            {userFoods.filter(f => !AVAILABLE_FOODS_LIST.includes(f)).map(food => (
              <div key={food} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm bg-brand-gold/15 border border-brand-gold/25 text-brand-gold">
                {food}
                <button onClick={() => removeFood(food)}><X size={12} /></button>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            {userFoods.length} food{userFoods.length !== 1 ? 's' : ''} selected. Regenerate your plan after making changes.
          </p>
        </div>
      </CustomModal>
    </div>
  );
}
