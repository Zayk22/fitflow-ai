import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Save, X, User, Target, Apple } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/PageHeader';
import { useAppStore } from '@/store/useAppStore';
import { userService } from '@/services/userService';
import { AVAILABLE_FOODS_LIST } from '@/data/mockData';
import { cn } from '@/lib/utils';
import type { FitnessGoal, ExperienceLevel, GymSchedule, WorkoutSplit } from '@/types';

function OptionChip<T extends string>({
  value, current, onSelect, children,
}: {
  value: T; current: T; onSelect: (v: T) => void; children: React.ReactNode;
}) {
  return (
    <button
      onClick={() => onSelect(value)}
      className={cn(
        'px-3 py-1.5 rounded-full text-sm font-medium border transition-all',
        current === value
          ? 'bg-primary/15 border-primary/30 text-primary'
          : 'bg-white/5 border-white/8 text-muted-foreground hover:border-white/20'
      )}
    >
      {children}
    </button>
  );
}

function ProfileSection({ title, icon: Icon, children }: {
  title: string; icon: typeof User; children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-premium p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-primary/12 flex items-center justify-center">
          <Icon size={14} className="text-primary" />
        </div>
        <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: 'Outfit, sans-serif' }}>{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export default function ProfilePage() {
  const user = useAppStore(s => s.user);
  const { updateUser } = useAppStore();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name ?? '');
  const [editAge, setEditAge] = useState(String(user?.age ?? ''));
  const [editWeight, setEditWeight] = useState(String(user?.weight ?? ''));
  const [editHeight, setEditHeight] = useState(String(user?.height ?? ''));
  const [editTargetWeight, setEditTargetWeight] = useState(String(user?.targetWeight ?? ''));
  const [editGoal, setEditGoal] = useState<FitnessGoal>(user?.fitnessGoal ?? 'fat_loss');
  const [editLevel, setEditLevel] = useState<ExperienceLevel>(user?.experienceLevel ?? 'beginner');
  const [editSchedule, setEditSchedule] = useState<GymSchedule>(user?.gymSchedule ?? 'morning');
  const [editSplit, setEditSplit] = useState<WorkoutSplit>(user?.workoutSplit ?? 'ppl');
  const [editFoods, setEditFoods] = useState<string[]>(user?.availableFoods ?? []);

  if (!user) return null;

  const bmi = userService.calculateBMI(user.weight, user.height);
  const bmiCategory = userService.getBMICategory(bmi);

  const saveProfile = () => {
    updateUser({
      name: editName,
      age: parseInt(editAge),
      weight: parseFloat(editWeight),
      height: parseFloat(editHeight),
      targetWeight: parseFloat(editTargetWeight),
      fitnessGoal: editGoal,
      experienceLevel: editLevel,
      gymSchedule: editSchedule,
      workoutSplit: editSplit,
      availableFoods: editFoods,
    });
    setIsEditing(false);
  };

  const toggleFood = (food: string) => {
    setEditFoods(prev => prev.includes(food) ? prev.filter(f => f !== food) : [...prev, food]);
  };

  const goalLabels: Record<FitnessGoal, string> = {
    fat_loss: 'Fat Loss',
    muscle_gain: 'Muscle Gain',
    recomposition: 'Body Recomp',
  };

  const levelLabels: Record<ExperienceLevel, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };

  const scheduleLabels: Record<GymSchedule, string> = {
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
  };

  const splitLabels: Record<WorkoutSplit, string> = {
    ppl: 'Push Pull Legs',
    upper_lower: 'Upper Lower',
    full_body: 'Full Body',
    bro_split: 'Bro Split',
  };

  return (
    <div className="space-y-5 pb-6">
      <PageHeader
        title="Profile"
        subtitle="Your fitness identity"
        action={
          !isEditing ? (
            <Button
              size="sm"
              onClick={() => setIsEditing(true)}
              className="bg-white/8 text-foreground hover:bg-white/12 border border-white/10 h-8 gap-1"
            >
              <Pencil size={13} />
              Edit
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setIsEditing(false)} className="border-white/10 bg-white/5 h-8 gap-1">
                <X size={13} />
                Cancel
              </Button>
              <Button size="sm" onClick={saveProfile} className="bg-primary text-primary-foreground h-8 gap-1">
                <Save size={13} />
                Save
              </Button>
            </div>
          )
        }
      />

      {/* Avatar / Identity */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-premium p-6 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-3 border-2 border-primary/25">
            <span className="text-3xl font-bold text-primary">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <h2 className="text-xl font-bold text-foreground mb-0.5" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {user.name}
          </h2>
          <p className="text-sm text-muted-foreground capitalize">{goalLabels[user.fitnessGoal]} • {levelLabels[user.experienceLevel]}</p>
          <div className="flex items-center justify-center gap-4 mt-3">
            <div className="text-center">
              <p className="text-lg font-bold text-brand-gold">{bmi}</p>
              <p className="text-xs text-muted-foreground">BMI</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">{user.weight}kg</p>
              <p className="text-xs text-muted-foreground">Weight</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <p className="text-lg font-bold text-foreground">{user.height}cm</p>
              <p className="text-xs text-muted-foreground">Height</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Personal Info */}
      <ProfileSection title="Personal Information" icon={User}>
        {!isEditing ? (
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: 'Name', value: user.name },
              { label: 'Age', value: `${user.age} years` },
              { label: 'Current Weight', value: `${user.weight} kg` },
              { label: 'Height', value: `${user.height} cm` },
              { label: 'Target Weight', value: `${user.targetWeight} kg` },
              { label: 'BMI', value: `${bmi} (${bmiCategory})` },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="font-medium text-foreground mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {[
              { label: 'Name', value: editName, setter: setEditName, type: 'text' },
              { label: 'Age', value: editAge, setter: setEditAge, type: 'number' },
              { label: 'Current Weight (kg)', value: editWeight, setter: setEditWeight, type: 'number' },
              { label: 'Height (cm)', value: editHeight, setter: setEditHeight, type: 'number' },
              { label: 'Target Weight (kg)', value: editTargetWeight, setter: setEditTargetWeight, type: 'number' },
            ].map(({ label, value, setter, type }) => (
              <div key={label}>
                <label className="text-xs text-muted-foreground mb-1 block">{label}</label>
                <Input
                  type={type}
                  value={value}
                  onChange={e => setter(e.target.value)}
                  className="bg-white/5 border-white/10 text-foreground h-9"
                />
              </div>
            ))}
          </div>
        )}
      </ProfileSection>

      {/* Fitness Settings */}
      <ProfileSection title="Fitness Settings" icon={Target}>
        {!isEditing ? (
          <div className="space-y-2.5 text-sm">
            {[
              { label: 'Goal', value: goalLabels[user.fitnessGoal] },
              { label: 'Experience', value: levelLabels[user.experienceLevel] },
              { label: 'Gym Schedule', value: scheduleLabels[user.gymSchedule] },
              { label: 'Workout Split', value: splitLabels[user.workoutSplit] },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center py-1.5 border-b border-white/5 last:border-0">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-medium text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Goal</p>
              <div className="flex flex-wrap gap-2">
                <OptionChip value="fat_loss" current={editGoal} onSelect={setEditGoal}>Fat Loss</OptionChip>
                <OptionChip value="muscle_gain" current={editGoal} onSelect={setEditGoal}>Muscle Gain</OptionChip>
                <OptionChip value="recomposition" current={editGoal} onSelect={setEditGoal}>Recomposition</OptionChip>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Experience Level</p>
              <div className="flex flex-wrap gap-2">
                <OptionChip value="beginner" current={editLevel} onSelect={setEditLevel}>Beginner</OptionChip>
                <OptionChip value="intermediate" current={editLevel} onSelect={setEditLevel}>Intermediate</OptionChip>
                <OptionChip value="advanced" current={editLevel} onSelect={setEditLevel}>Advanced</OptionChip>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Gym Schedule</p>
              <div className="flex flex-wrap gap-2">
                <OptionChip value="morning" current={editSchedule} onSelect={setEditSchedule}>Morning</OptionChip>
                <OptionChip value="afternoon" current={editSchedule} onSelect={setEditSchedule}>Afternoon</OptionChip>
                <OptionChip value="evening" current={editSchedule} onSelect={setEditSchedule}>Evening</OptionChip>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Workout Split</p>
              <div className="flex flex-wrap gap-2">
                <OptionChip value="ppl" current={editSplit} onSelect={setEditSplit}>PPL</OptionChip>
                <OptionChip value="upper_lower" current={editSplit} onSelect={setEditSplit}>Upper Lower</OptionChip>
                <OptionChip value="full_body" current={editSplit} onSelect={setEditSplit}>Full Body</OptionChip>
                <OptionChip value="bro_split" current={editSplit} onSelect={setEditSplit}>Bro Split</OptionChip>
              </div>
            </div>
          </div>
        )}
      </ProfileSection>

      {/* Available Foods */}
      <ProfileSection title="Available Foods" icon={Apple}>
        {!isEditing ? (
          <div className="flex flex-wrap gap-1.5">
            {user.availableFoods.map(food => (
              <span key={food} className="px-2.5 py-1 rounded-full text-xs bg-white/6 text-muted-foreground">
                {food}
              </span>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_FOODS_LIST.map(food => (
              <button
                key={food}
                onClick={() => toggleFood(food)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                  editFoods.includes(food)
                    ? 'bg-primary/15 border-primary/30 text-primary'
                    : 'bg-white/5 border-white/8 text-muted-foreground hover:border-white/20'
                )}
              >
                {food}
              </button>
            ))}
          </div>
        )}
      </ProfileSection>
    </div>
  );
}
