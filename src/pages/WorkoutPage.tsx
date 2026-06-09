import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, Clock, Dumbbell, Zap, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/PageHeader';
import { CustomModal } from '@/components/shared/CustomModal';
import { useAppStore } from '@/store/useAppStore';
import { workoutService } from '@/services/workoutService';
import { CARDIO_CALORIE_RATES } from '@/data/mockData';
import { cn } from '@/lib/utils';
import type { Workout, Exercise, CardioType } from '@/types';

const DAYS: Workout['day'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function ExerciseRow({ exercise }: { exercise: Exercise }) {
  const [expanded, setExpanded] = useState(false);
  const isComplete = workoutService.isExerciseComplete(exercise.id);
  const toggleExerciseComplete = useAppStore(s => s.toggleExerciseComplete);

  return (
    <motion.div
      layout
      className={cn(
        'rounded-xl border transition-all duration-200 overflow-hidden',
        isComplete ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-white/6 bg-white/3'
      )}
    >
      <div className="flex items-center gap-3 p-3.5">
        <button
          onClick={() => toggleExerciseComplete(exercise.id)}
          className={cn(
            'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200',
            isComplete ? 'bg-emerald-500 border-emerald-500' : 'border-white/25 hover:border-white/50'
          )}
        >
          {isComplete && <Check size={12} className="text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <p className={cn('text-sm font-medium', isComplete ? 'line-through text-muted-foreground' : 'text-foreground')}>
            {exercise.name}
          </p>
          <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
            <span className="font-semibold text-brand-gold">{exercise.sets} × {exercise.reps}</span>
            <span className="flex items-center gap-1"><Timer size={9} />{exercise.restTime}s rest</span>
          </div>
        </div>

        <button
          onClick={() => setExpanded(e => !e)}
          className="text-muted-foreground hover:text-foreground transition-colors p-1"
        >
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="px-3.5 pb-3.5 pt-0 border-t border-white/5"
          >
            <div className="pt-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-muted-foreground mb-0.5">Equipment</p>
                <p className="text-foreground font-medium">{exercise.equipment}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-0.5">Muscle Group</p>
                <p className="text-foreground font-medium">{exercise.muscleGroup}</p>
              </div>
              <div className="col-span-2">
                <p className="text-muted-foreground mb-0.5">Alternative</p>
                <p className="text-brand-gold font-medium">{exercise.alternativeExercise}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function WorkoutPage() {
  const plan = workoutService.getWeeklyPlan();
  const addCardioSession = useAppStore(s => s.addCardioSession);
  const user = useAppStore(s => s.user);

  const today = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];
  const [activeDay, setActiveDay] = useState<Workout['day']>(today);
  const [showCardioModal, setShowCardioModal] = useState(false);
  const [cardioType, setCardioType] = useState<CardioType>('treadmill');
  const [cardioDuration, setCardioDuration] = useState('20');

  const currentWorkout = plan.workouts.find(w => w.day === activeDay);

  const completionRate = currentWorkout
    ? workoutService.getCompletionRate(currentWorkout.exercises)
    : 0;

  const estimatedCardioCalories = Math.round(
    (CARDIO_CALORIE_RATES[cardioType] ?? 9) * parseInt(cardioDuration || '0')
  );

  const logCardio = () => {
    addCardioSession({
      id: `cardio_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type: cardioType,
      duration: parseInt(cardioDuration),
      caloriesBurned: estimatedCardioCalories,
    });
    setShowCardioModal(false);
  };

  return (
    <div className="space-y-5 pb-6">
      <PageHeader
        title="Workout Planner"
        subtitle={`${plan.split.replace('_', ' ').toUpperCase()} — ${user?.experienceLevel ?? 'intermediate'} level`}
        action={
          <Button
            size="sm"
            onClick={() => setShowCardioModal(true)}
            className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/25 h-8 gap-1"
          >
            <Zap size={13} />
            Log Cardio
          </Button>
        }
      />

      {/* Day tabs */}
      <div className="flex gap-1 overflow-x-auto scrollbar-thin pb-1">
        {DAYS.map(day => {
          const workout = plan.workouts.find(w => w.day === day);
          const isRest = workout?.isRestDay;
          const isActive = day === activeDay;
          const isToday = day === today;
          return (
            <motion.button
              key={day}
              whileTap={{ scale: 0.93 }}
              onClick={() => setActiveDay(day)}
              className={cn(
                'flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 relative',
                isActive
                  ? 'bg-primary text-primary-foreground glow-red'
                  : isRest
                  ? 'bg-white/3 text-muted-foreground/60 hover:bg-white/6'
                  : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground'
              )}
            >
              {day}
              {isToday && !isActive && (
                <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-brand-gold" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Workout header */}
      {currentWorkout && (
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium p-4"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {currentWorkout.name}
              </h2>
              {!currentWorkout.isRestDay && (
                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock size={11} />{currentWorkout.estimatedDuration} min</span>
                  <span className="flex items-center gap-1"><Dumbbell size={11} />{currentWorkout.exercises.length} exercises</span>
                  <span className="flex items-center gap-1"><Zap size={11} />~{currentWorkout.caloriesBurned} kcal</span>
                </div>
              )}
            </div>
            {!currentWorkout.isRestDay && (
              <div className="text-right">
                <p className="text-xl font-bold text-brand-gold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {completionRate}%
                </p>
                <p className="text-xs text-muted-foreground">complete</p>
              </div>
            )}
          </div>

          {!currentWorkout.isRestDay && (
            <div className="mt-3">
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${completionRate}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full progress-gradient rounded-full"
                />
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Rest day */}
      {currentWorkout?.isRestDay && (
        <motion.div
          key={`rest-${activeDay}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card-premium p-10 text-center"
        >
          <div className="text-5xl mb-4">😴</div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Rest Day</h3>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">
            Recovery is where the gains happen. Focus on nutrition, hydration, and sleep today.
          </p>
          <Button
            onClick={() => setShowCardioModal(true)}
            variant="outline"
            className="mt-6 border-white/10 bg-white/5 text-foreground"
          >
            Optional Light Cardio
          </Button>
        </motion.div>
      )}

      {/* Exercises list */}
      {currentWorkout && !currentWorkout.isRestDay && (
        <div className="space-y-2">
          {currentWorkout.exercises.map((exercise, i) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <ExerciseRow exercise={exercise} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Cardio Modal */}
      <CustomModal
        isOpen={showCardioModal}
        onClose={() => setShowCardioModal(false)}
        title="Log Cardio Session"
        footer={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowCardioModal(false)} className="flex-1 border-white/10 bg-white/5">Cancel</Button>
            <Button onClick={logCardio} className="flex-1 bg-primary text-primary-foreground">Log Session</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Cardio Type</label>
            <Select value={cardioType} onValueChange={v => setCardioType(v as CardioType)}>
              <SelectTrigger className="bg-white/5 border-white/10 text-foreground w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-white/10">
                <SelectItem value="treadmill">🏃 Treadmill</SelectItem>
                <SelectItem value="stairmaster">🪜 Stairmaster</SelectItem>
                <SelectItem value="bicycle">🚴 Bicycle</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Duration (minutes)</label>
            <Input
              type="number"
              value={cardioDuration}
              onChange={e => setCardioDuration(e.target.value)}
              className="bg-white/5 border-white/10 text-foreground"
              min="1" max="120"
            />
          </div>
          {parseInt(cardioDuration) > 0 && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <p className="text-sm text-muted-foreground">Estimated Calories Burned</p>
              <p className="text-2xl font-bold text-emerald-400">{estimatedCardioCalories} kcal</p>
            </div>
          )}
        </div>
      </CustomModal>
    </div>
  );
}
