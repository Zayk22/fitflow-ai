import { motion } from 'framer-motion';
import { Check, Flame, Dumbbell, Zap, Activity, Timer, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/shared/MetricCard';
import { ProgressCard } from '@/components/shared/ProgressCard';
import { CoachInsightCard } from '@/components/shared/CoachInsightCard';
import { useAppStore } from '@/store/useAppStore';
import { userService } from '@/services/userService';
import { workoutService } from '@/services/workoutService';
import { mealService } from '@/services/mealService';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const user = useAppStore(s => s.user);
  const exerciseCompletions = useAppStore(s => s.exerciseCompletions);
  const toggleExerciseComplete = useAppStore(s => s.toggleExerciseComplete);
  const insights = useAppStore(s => s.insights);
  const cardioSessions = useAppStore(s => s.cardioSessions);

  const greeting = userService.getGreeting();
  const stats = user ? userService.calculateDashboardStats(user) : null;
  const todaysWorkout = workoutService.getTodaysWorkout();
  const mealPlan = mealService.getCurrentMealPlan();

  const todayCardio = cardioSessions
    .filter(s => s.date === new Date().toISOString().split('T')[0])
    .reduce((acc, s) => acc + s.caloriesBurned, 0);

  if (!user || !stats) return null;

  const topExercises = todaysWorkout?.exercises.slice(0, 4) ?? [];

  return (
    <div className="space-y-6 pb-6">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-start justify-between"
      >
        <div>
          <p className="text-sm text-muted-foreground mb-0.5">{greeting},</p>
          <h1 className="text-3xl font-bold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {user.name} 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1 capitalize">
            {user.fitnessGoal.replace('_', ' ')} • {user.experienceLevel}
          </p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1.5 bg-brand-red/12 border border-brand-red/20 rounded-full px-3 py-1.5">
            <Flame size={14} className="text-brand-red" />
            <span className="text-sm font-bold text-brand-red">{stats.currentStreak}</span>
            <span className="text-xs text-muted-foreground">day streak</span>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard
          title="BMI"
          value={stats.bmi}
          subtitle={stats.bmiCategory}
          icon={<Activity size={16} className="text-brand-red" />}
          accentColor="red"
          index={0}
        />
        <MetricCard
          title="Weekly Workouts"
          value={stats.weeklyWorkouts}
          subtitle="This week"
          icon={<Dumbbell size={16} className="text-brand-gold" />}
          accentColor="gold"
          index={1}
        />
        <MetricCard
          title="Calories Consumed"
          value={stats.caloriesConsumed}
          unit="kcal"
          subtitle={`Target: ${stats.caloriesTarget}kcal`}
          icon={<Zap size={16} className="text-emerald-400" />}
          accentColor="emerald"
          index={2}
        />
        <MetricCard
          title="Calories Burned"
          value={stats.caloriesBurned + todayCardio}
          unit="kcal"
          subtitle="Workout + Cardio"
          icon={<Flame size={16} className="text-brand-red" />}
          accentColor="red"
          index={3}
        />
      </div>

      {/* Weight Goal Progress */}
      <ProgressCard
        title="Weight Goal Progress"
        current={stats.currentWeight}
        target={stats.targetWeight}
        percentage={stats.goalProgress}
        subtitle={`${stats.weightLost.toFixed(1)}kg lost — ${stats.targetWeight - stats.currentWeight > 0 ? (stats.currentWeight - stats.targetWeight).toFixed(1) + 'kg to go' : 'Goal reached!'}`}
        accentColor="red"
      />

      {/* Today's Meal Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="card-premium p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Today's Meals
          </h2>
          <Link to="/meals">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground h-7 px-2 gap-1">
              View all <ChevronRight size={12} />
            </Button>
          </Link>
        </div>
        <div className="space-y-2">
          {mealPlan.meals.slice(0, 3).map((meal, i) => (
            <motion.div
              key={meal.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{meal.name}</p>
                <p className="text-xs text-muted-foreground">{meal.portionSize}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-brand-gold">{meal.macros.calories} kcal</p>
                <p className="text-xs text-muted-foreground">{meal.macros.protein}g protein</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-white/5 flex justify-between text-xs text-muted-foreground">
          <span>Total: <span className="text-brand-gold font-semibold">{mealPlan.totalCalories} kcal</span></span>
          <span>Protein: <span className="text-emerald-400 font-semibold">{mealPlan.totalProtein}g</span></span>
          <span>Carbs: <span className="text-blue-400 font-semibold">{mealPlan.totalCarbs}g</span></span>
        </div>
      </motion.div>

      {/* Today's Workout Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="card-premium p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Today's Workout
            </h2>
            {todaysWorkout && (
              <p className="text-xs text-muted-foreground mt-0.5">{todaysWorkout.name}</p>
            )}
          </div>
          <Link to="/workout">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground h-7 px-2 gap-1">
              Full plan <ChevronRight size={12} />
            </Button>
          </Link>
        </div>

        {todaysWorkout?.isRestDay ? (
          <div className="py-6 text-center">
            <div className="text-3xl mb-2">😴</div>
            <p className="text-sm text-muted-foreground">Rest day — focus on recovery & nutrition</p>
          </div>
        ) : (
          <div className="space-y-2">
            {topExercises.map((exercise, i) => (
              <motion.div
                key={exercise.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                className={cn(
                  'flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200',
                  exerciseCompletions[exercise.id] ? 'bg-emerald-500/8' : 'bg-white/3'
                )}
              >
                <button
                  onClick={() => toggleExerciseComplete(exercise.id)}
                  className={cn(
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200',
                    exerciseCompletions[exercise.id]
                      ? 'bg-emerald-500 border-emerald-500'
                      : 'border-white/20 hover:border-white/40'
                  )}
                >
                  {exerciseCompletions[exercise.id] && <Check size={11} className="text-white" />}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={cn('text-sm font-medium', exerciseCompletions[exercise.id] ? 'line-through text-muted-foreground' : 'text-foreground')}>
                    {exercise.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{exercise.sets} sets × {exercise.reps} reps</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Timer size={10} />
                  <span>{exercise.restTime}s</span>
                </div>
              </motion.div>
            ))}
            {(todaysWorkout?.exercises.length ?? 0) > 4 && (
              <p className="text-xs text-muted-foreground text-center pt-1">
                +{(todaysWorkout?.exercises.length ?? 0) - 4} more exercises
              </p>
            )}
          </div>
        )}

        {todaysWorkout && !todaysWorkout.isRestDay && (
          <div className="mt-3 pt-3 border-t border-white/5 flex gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Timer size={11} />
              <span>{todaysWorkout.estimatedDuration} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Flame size={11} />
              <span>~{todaysWorkout.caloriesBurned} kcal</span>
            </div>
            <div className="flex items-center gap-1">
              <Dumbbell size={11} />
              <span>{workoutService.getCompletionRate(todaysWorkout.exercises)}% done</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Cardio Summary */}
      {todayCardio > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="card-premium p-4 flex items-center justify-between border-emerald-500/15"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/12 flex items-center justify-center">
              <Activity size={18} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Cardio Today</p>
              <p className="text-xs text-muted-foreground">Session logged</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-base font-bold text-emerald-400">{todayCardio} kcal</p>
            <p className="text-xs text-muted-foreground">burned</p>
          </div>
        </motion.div>
      )}

      {/* AI Coach Insights */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
            AI Coach Insights
          </h2>
          <Link to="/coach">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground h-7 px-2 gap-1">
              See all <ChevronRight size={12} />
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {insights.slice(0, 2).map((insight, i) => (
            <CoachInsightCard key={insight.id} insight={insight} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
