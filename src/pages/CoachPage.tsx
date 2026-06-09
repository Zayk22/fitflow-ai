import { motion } from 'framer-motion';
import { Brain, TrendingUp, Dumbbell, Utensils, Heart, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/PageHeader';
import { CoachInsightCard } from '@/components/shared/CoachInsightCard';
import { useAppStore } from '@/store/useAppStore';
import { userService } from '@/services/userService';
import { workoutService } from '@/services/workoutService';
import { cn } from '@/lib/utils';

export default function CoachPage() {
  const user = useAppStore(s => s.user);
  const insights = useAppStore(s => s.insights);

  const stats = user ? userService.calculateDashboardStats(user) : null;
  const todaysWorkout = workoutService.getTodaysWorkout();
  const completionRate = todaysWorkout
    ? workoutService.getCompletionRate(todaysWorkout.exercises)
    : 0;

  const weeklyStats = [
    { icon: Dumbbell, label: 'Workouts', value: '5 / 6', color: 'text-brand-red' },
    { icon: Utensils, label: 'Avg Calories', value: '1,680 kcal', color: 'text-brand-gold' },
    { icon: TrendingUp, label: 'Weight Change', value: '-0.8kg', color: 'text-emerald-400' },
    { icon: Heart, label: 'Cardio Sessions', value: '2 done', color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-6 pb-6">
      <PageHeader
        title="AI Coach"
        subtitle="Personalized insights powered by your data"
        badge="AI"
      />

      {/* Coach avatar / hero */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium p-6 relative overflow-hidden"
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-red/8 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-brand-gold/8 blur-3xl" />

        <div className="relative flex items-center gap-4">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-red to-brand-gold flex items-center justify-center glow-red flex-shrink-0"
          >
            <Brain size={28} className="text-white" />
          </motion.div>
          <div>
            <h2 className="text-lg font-bold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
              FitFlow AI Coach
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Analysing your data to optimize your results
            </p>
            {user && (
              <p className="text-xs text-brand-gold mt-1 font-medium">
                {stats?.currentStreak} day streak • {stats?.goalProgress}% to goal
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Weekly Performance Summary */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card-premium p-5"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
          This Week's Summary
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {weeklyStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className="glass rounded-xl p-3 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg glass-strong flex items-center justify-center flex-shrink-0">
                <stat.icon size={16} className={stat.color} />
              </div>
              <div>
                <p className={cn('text-sm font-bold', stat.color)}>{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Today's Focus */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="card-premium p-5 border-brand-gold/20"
      >
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb size={16} className="text-brand-gold" />
          <h3 className="text-sm font-semibold text-foreground">Today's Focus</h3>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          {completionRate < 100 && todaysWorkout && !todaysWorkout.isRestDay && (
            <p>• Complete today's workout: <span className="text-foreground font-medium">{100 - completionRate}% remaining</span></p>
          )}
          <p>• Hit your protein target: <span className="text-emerald-400 font-medium">aim for 145g</span></p>
          <p>• Drink at least <span className="text-blue-400 font-medium">3L of water</span></p>
          <p>• Sleep <span className="text-brand-gold font-medium">7-9 hours</span> for optimal recovery</p>
        </div>
      </motion.div>

      {/* All Insights */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3">All Insights</h3>
        <div className="space-y-3">
          {insights.map((insight, i) => (
            <CoachInsightCard key={insight.id} insight={insight} index={i} />
          ))}
        </div>
      </div>

      {/* Progression recommendation */}
      {user?.experienceLevel === 'intermediate' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card-premium p-5 border-brand-gold/25"
        >
          <div className="absolute inset-0 bg-brand-gold/3 rounded-2xl" />
          <div className="relative">
            <h3 className="text-sm font-semibold text-brand-gold mb-2">Level Up Recommendation</h3>
            <p className="text-xs text-muted-foreground mb-3">
              You've been consistently completing workouts with high intensity. Your strength and endurance suggest you may be ready to advance.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">14 days of consistency required</span>
              <Button size="sm" className="bg-brand-gold/15 text-brand-gold border border-brand-gold/25 hover:bg-brand-gold/25 h-7 text-xs">
                View Advanced Plan
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
