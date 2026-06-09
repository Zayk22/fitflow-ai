import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Flame, Check, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import { userService } from '@/services/userService';
import { AVAILABLE_FOODS_LIST } from '@/data/mockData';
import type { FitnessGoal, ExperienceLevel, GymSchedule, WorkoutSplit } from '@/types';

const TOTAL_STEPS = 6;

const stepVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

function OptionButton<T extends string>({
  value, current, onSelect, children, description,
}: {
  value: T; current: T | undefined; onSelect: (v: T) => void; children: React.ReactNode; description?: string;
}) {
  const active = current === value;
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => onSelect(value)}
      className={cn(
        'w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200',
        active
          ? 'border-primary bg-primary/12 text-foreground'
          : 'border-white/8 bg-white/3 text-muted-foreground hover:border-white/15 hover:text-foreground'
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className={cn('text-sm font-medium', active ? 'text-foreground' : '')}>{children}</p>
          {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
        </div>
        {active && (
          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <Check size={11} className="text-primary-foreground" />
          </div>
        )}
      </div>
    </motion.button>
  );
}

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAppStore();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  // Form state
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal | undefined>();
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel | undefined>();
  const [gymSchedule, setGymSchedule] = useState<GymSchedule | undefined>();
  const [workoutSplit, setWorkoutSplit] = useState<WorkoutSplit | undefined>();
  const [selectedFoods, setSelectedFoods] = useState<string[]>(['Rice', 'Eggs', 'Chicken', 'Beans']);
  const [customFood, setCustomFood] = useState('');

  const canNext = () => {
    switch (step) {
      case 1: return name && age && weight && height && targetWeight;
      case 2: return !!fitnessGoal;
      case 3: return !!experienceLevel;
      case 4: return !!gymSchedule;
      case 5: return !!workoutSplit;
      case 6: return selectedFoods.length > 0;
      default: return false;
    }
  };

  const goNext = () => {
    if (!canNext()) return;
    if (step < TOTAL_STEPS) {
      setDirection(1);
      setStep(s => s + 1);
    } else {
      handleSubmit();
    }
  };

  const goBack = () => {
    if (step > 1) {
      setDirection(-1);
      setStep(s => s - 1);
    }
  };

  const toggleFood = (food: string) => {
    setSelectedFoods(prev =>
      prev.includes(food) ? prev.filter(f => f !== food) : [...prev, food]
    );
  };

  const addCustomFood = () => {
    const trimmed = customFood.trim();
    if (trimmed && !selectedFoods.includes(trimmed)) {
      setSelectedFoods(prev => [...prev, trimmed]);
      setCustomFood('');
    }
  };

  const handleSubmit = () => {
    const user = userService.createUser({
      name, age: parseInt(age), weight: parseFloat(weight),
      height: parseFloat(height), targetWeight: parseFloat(targetWeight),
      fitnessGoal, experienceLevel, gymSchedule, workoutSplit,
      availableFoods: selectedFoods,
    });
    completeOnboarding(user);
    navigate('/dashboard');
  };

  const stepLabels = ['Personal', 'Goal', 'Level', 'Schedule', 'Split', 'Foods'];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
            <Flame className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>
            FitFlow <span className="text-gradient-red">AI</span>
          </span>
        </div>
        <span className="text-sm text-muted-foreground">{step} of {TOTAL_STEPS}</span>
      </div>

      {/* Progress bar */}
      <div className="px-6 mb-8">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full progress-gradient rounded-full"
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>
        <div className="flex justify-between mt-2">
          {stepLabels.map((label, i) => (
            <span key={label} className={cn('text-xs', i + 1 <= step ? 'text-primary' : 'text-muted-foreground/40')}>
              {i + 1 <= step ? '●' : '○'}
            </span>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex flex-col px-6 max-w-lg mx-auto w-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-1"
          >
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    Welcome to FitFlow AI
                  </h2>
                  <p className="text-muted-foreground text-sm">Let's start with the basics to personalize your experience.</p>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Full Name', value: name, setter: setName, placeholder: 'e.g. Chukwuemeka', type: 'text' },
                    { label: 'Age (years)', value: age, setter: setAge, placeholder: 'e.g. 26', type: 'number' },
                    { label: 'Current Weight (kg)', value: weight, setter: setWeight, placeholder: 'e.g. 82', type: 'number' },
                    { label: 'Height (cm)', value: height, setter: setHeight, placeholder: 'e.g. 178', type: 'number' },
                    { label: 'Target Weight (kg)', value: targetWeight, setter: setTargetWeight, placeholder: 'e.g. 74', type: 'number' },
                  ].map(({ label, value, setter, placeholder, type }) => (
                    <div key={label}>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
                      <Input
                        type={type}
                        value={value}
                        onChange={e => setter(e.target.value)}
                        placeholder={placeholder}
                        className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground/50 focus-visible:border-primary"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Fitness Goal */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>What's your goal?</h2>
                  <p className="text-muted-foreground text-sm">Your goal shapes every aspect of your plan.</p>
                </div>
                <div className="space-y-3">
                  <OptionButton value="fat_loss" current={fitnessGoal} onSelect={setFitnessGoal} description="Lose fat, reveal definition, improve health">Fat Loss 🔥</OptionButton>
                  <OptionButton value="muscle_gain" current={fitnessGoal} onSelect={setFitnessGoal} description="Build muscle mass and increase strength">Muscle Gain 💪</OptionButton>
                  <OptionButton value="recomposition" current={fitnessGoal} onSelect={setFitnessGoal} description="Lose fat and gain muscle simultaneously">Body Recomposition ⚡</OptionButton>
                </div>
              </div>
            )}

            {/* Step 3: Experience Level */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Your experience level?</h2>
                  <p className="text-muted-foreground text-sm">This determines your workout intensity and complexity.</p>
                </div>
                <div className="space-y-3">
                  <OptionButton value="beginner" current={experienceLevel} onSelect={setExperienceLevel} description="Less than 1 year training, learning form and fundamentals">Beginner 🌱</OptionButton>
                  <OptionButton value="intermediate" current={experienceLevel} onSelect={setExperienceLevel} description="1–3 years training, solid foundation, ready for progression">Intermediate ⚡</OptionButton>
                  <OptionButton value="advanced" current={experienceLevel} onSelect={setExperienceLevel} description="3+ years training, advanced techniques, peak performance">Advanced 🏆</OptionButton>
                </div>
              </div>
            )}

            {/* Step 4: Gym Schedule */}
            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Preferred gym time?</h2>
                  <p className="text-muted-foreground text-sm">We'll plan your meals and recovery around this.</p>
                </div>
                <div className="space-y-3">
                  <OptionButton value="morning" current={gymSchedule} onSelect={setGymSchedule} description="5AM – 10AM, fresh energy, fasted or pre-fed training">Morning 🌅</OptionButton>
                  <OptionButton value="afternoon" current={gymSchedule} onSelect={setGymSchedule} description="11AM – 4PM, peak performance window">Afternoon ☀️</OptionButton>
                  <OptionButton value="evening" current={gymSchedule} onSelect={setGymSchedule} description="5PM – 9PM, after work, great for strength">Evening 🌙</OptionButton>
                </div>
              </div>
            )}

            {/* Step 5: Workout Split */}
            {step === 5 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Choose your split</h2>
                  <p className="text-muted-foreground text-sm">Your weekly workout structure.</p>
                </div>
                <div className="space-y-3">
                  <OptionButton value="ppl" current={workoutSplit} onSelect={setWorkoutSplit} description="Push, Pull, Legs — 6 days/week, high volume">Push Pull Legs 🔥</OptionButton>
                  <OptionButton value="upper_lower" current={workoutSplit} onSelect={setWorkoutSplit} description="Upper / Lower — 4 days/week, balanced approach">Upper Lower ⚖️</OptionButton>
                  <OptionButton value="full_body" current={workoutSplit} onSelect={setWorkoutSplit} description="Full Body — 3 days/week, great for beginners">Full Body 💪</OptionButton>
                  <OptionButton value="bro_split" current={workoutSplit} onSelect={setWorkoutSplit} description="Chest/Back/Shoulders/Arms/Legs — classic bodybuilder split">Bro Split 🏋️</OptionButton>
                </div>
              </div>
            )}

            {/* Step 6: Available Foods */}
            {step === 6 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Your available foods</h2>
                  <p className="text-muted-foreground text-sm">Select foods you have access to. Your meal plan will be built around these.</p>
                </div>

                {/* Custom food input */}
                <div className="flex gap-2">
                  <Input
                    value={customFood}
                    onChange={e => setCustomFood(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addCustomFood()}
                    placeholder="Add custom food..."
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground/50 focus-visible:border-primary"
                  />
                  <Button onClick={addCustomFood} size="icon" variant="outline" className="border-white/10 bg-white/5 flex-shrink-0">
                    <Plus size={16} />
                  </Button>
                </div>

                {/* Food grid */}
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_FOODS_LIST.map(food => (
                    <motion.button
                      key={food}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => toggleFood(food)}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-150',
                        selectedFoods.includes(food)
                          ? 'bg-primary/15 border-primary/30 text-primary'
                          : 'bg-white/5 border-white/8 text-muted-foreground hover:border-white/20'
                      )}
                    >
                      {food}
                    </motion.button>
                  ))}
                </div>

                {/* Custom selected */}
                {selectedFoods.filter(f => !AVAILABLE_FOODS_LIST.includes(f)).length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Custom foods:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedFoods.filter(f => !AVAILABLE_FOODS_LIST.includes(f)).map(food => (
                        <div key={food} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm bg-brand-gold/15 border border-brand-gold/25 text-brand-gold">
                          {food}
                          <button onClick={() => toggleFood(food)} className="hover:text-foreground transition-colors">
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 pb-10 pt-6">
          {step > 1 && (
            <Button
              variant="outline"
              onClick={goBack}
              className="flex-1 border-white/10 bg-white/5 text-foreground hover:bg-white/10"
            >
              <ChevronLeft size={16} className="mr-1" />
              Back
            </Button>
          )}
          <motion.div className={cn('flex-1', step === 1 ? 'w-full' : '')} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={goNext}
              disabled={!canNext()}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold disabled:opacity-40"
            >
              {step === TOTAL_STEPS ? 'Start My Journey 🚀' : 'Continue'}
              {step < TOTAL_STEPS && <ChevronRight size={16} className="ml-1" />}
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
