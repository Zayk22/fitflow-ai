import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, TrendingDown, Scale, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/PageHeader';
import { MetricCard } from '@/components/shared/MetricCard';
import { CustomModal } from '@/components/shared/CustomModal';
import {
  ChartContainer, ChartTooltip, ChartTooltipContent,
} from '@/components/ui/chart';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { useAppStore } from '@/store/useAppStore';
import { weightService } from '@/services/weightService';
import { userService } from '@/services/userService';
import { achievementService } from '@/services/achievementService';
import type { ChartConfig } from '@/components/ui/chart';

const chartConfig: ChartConfig = {
  weight: { label: 'Weight (kg)', color: 'var(--chart-1)' },
};

type PhotoAngle = 'front' | 'side' | 'back';

export default function AnalysisPage() {
  const user = useAppStore(s => s.user);
  const weightLogs = useAppStore(s => s.weightLogs);
  const progressPhotos = useAppStore(s => s.progressPhotos);
  const { addProgressPhoto } = useAppStore();

  const [showLogModal, setShowLogModal] = useState(false);
  const [logWeight, setLogWeight] = useState('');
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [logNotes, setLogNotes] = useState('');
  const [compareAngle, setCompareAngle] = useState<PhotoAngle>('front');
  const [sliderPos, setSliderPos] = useState(50);

  const chartData = weightService.getChartData();
  const latestWeight = weightService.getLatestWeight() ?? user?.weight ?? 0;
  const trend = weightService.getWeightTrend();
  const bmi = user ? userService.calculateBMI(user.weight, user.height) : 0;
  const bmiCategory = userService.getBMICategory(bmi);

  const saveWeightLog = () => {
    if (!logWeight) return;
    weightService.addLog(parseFloat(logWeight), logDate, logNotes || undefined);
    achievementService.checkAndUnlock();
    setShowLogModal(false);
    setLogWeight('');
    setLogNotes('');
  };

  const handlePhotoUpload = (angle: PhotoAngle) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        addProgressPhoto({
          id: `photo_${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          angle,
          dataUrl: ev.target?.result as string,
        });
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const getPhotosForAngle = (angle: PhotoAngle) =>
    progressPhotos.filter(p => p.angle === angle).sort((a, b) => a.date.localeCompare(b.date));

  const photosForAngle = getPhotosForAngle(compareAngle);
  const beforePhoto = photosForAngle[0];
  const afterPhoto = photosForAngle[photosForAngle.length - 1];

  const weightChange = weightLogs.length >= 2
    ? +(latestWeight - weightLogs[0].weight).toFixed(1)
    : 0;

  return (
    <div className="space-y-6 pb-6">
      <PageHeader
        title="Body Analysis"
        subtitle="Track your physical transformation"
        action={
          <Button
            size="sm"
            onClick={() => setShowLogModal(true)}
            className="bg-primary/15 text-primary border border-primary/20 hover:bg-primary/25 h-8 gap-1"
          >
            <Plus size={13} />
            Log Weight
          </Button>
        }
      />

      {/* BMI & Stats */}
      <div className="grid grid-cols-2 gap-3">
        <MetricCard
          title="Current BMI"
          value={bmi}
          subtitle={bmiCategory}
          icon={<Scale size={16} className="text-brand-red" />}
          accentColor="red"
          index={0}
        />
        <MetricCard
          title="Current Weight"
          value={latestWeight}
          unit="kg"
          subtitle={user ? `Goal: ${user.targetWeight}kg` : ''}
          icon={<TrendingDown size={16} className="text-brand-gold" />}
          trend={trend}
          trendValue={weightChange !== 0 ? `${weightChange > 0 ? '+' : ''}${weightChange}kg total` : 'Stable'}
          accentColor="gold"
          index={1}
        />
      </div>

      {/* BMI visual gauge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-premium p-5"
      >
        <h3 className="text-sm font-medium text-muted-foreground mb-4">BMI Scale</h3>
        <div className="relative h-3 rounded-full overflow-hidden bg-gradient-to-r from-blue-400 via-emerald-400 via-brand-gold to-brand-red">
          <motion.div
            initial={{ left: '0%' }}
            animate={{ left: `${Math.min(90, Math.max(5, ((bmi - 15) / 25) * 100))}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-foreground border-2 border-background shadow-lg"
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>Underweight</span>
          <span>Normal</span>
          <span>Overweight</span>
          <span>Obese</span>
        </div>
        <p className="text-center mt-3 text-sm font-semibold">
          Your BMI: <span className="text-brand-gold">{bmi}</span> — <span className="text-foreground">{bmiCategory}</span>
        </p>
      </motion.div>

      {/* Weight Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card-premium p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Weight Trend (8 Weeks)</h3>
          <span className={
            trend === 'down' ? 'text-xs text-emerald-400 font-medium' :
            trend === 'up' ? 'text-xs text-brand-red font-medium' :
            'text-xs text-muted-foreground'
          }>
            {trend === 'down' ? '↓ Losing weight' : trend === 'up' ? '↑ Gaining weight' : '→ Maintaining'}
          </span>
        </div>

        <ChartContainer config={chartConfig} className="h-48 w-full">
          <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 5%)" />
            <XAxis
              dataKey="label"
              tick={{ fill: 'oklch(0.55 0 0)', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={['dataMin - 2', 'dataMax + 2']}
              tick={{ fill: 'oklch(0.55 0 0)', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="weight"
              stroke="var(--chart-1)"
              strokeWidth={2}
              fill="url(#weightGrad)"
              dot={{ fill: 'var(--chart-1)', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5, fill: 'var(--chart-1)' }}
            />
          </AreaChart>
        </ChartContainer>

        {/* Recent logs */}
        <div className="mt-4 pt-4 border-t border-white/5">
          <p className="text-xs text-muted-foreground mb-2">Recent Logs</p>
          <div className="space-y-1.5 max-h-32 overflow-y-auto scrollbar-thin">
            {[...weightLogs].reverse().slice(0, 5).map(log => (
              <div key={log.id} className="flex justify-between text-xs">
                <span className="text-muted-foreground">
                  {new Date(log.date).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}
                </span>
                <span className="text-foreground font-medium">{log.weight} kg</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Progress Photos */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card-premium p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Progress Photos</h3>
          <div className="flex gap-1">
            {(['front', 'side', 'back'] as PhotoAngle[]).map(angle => (
              <button
                key={angle}
                onClick={() => setCompareAngle(angle)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  compareAngle === angle ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {angle.charAt(0).toUpperCase() + angle.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Upload buttons */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {(['front', 'side', 'back'] as PhotoAngle[]).map(angle => {
            const photos = getPhotosForAngle(angle);
            const latest = photos[photos.length - 1];
            return (
              <button
                key={angle}
                onClick={() => handlePhotoUpload(angle)}
                className="aspect-[3/4] rounded-xl border-2 border-dashed border-white/15 hover:border-primary/40 transition-all duration-200 flex flex-col items-center justify-center gap-2 overflow-hidden relative"
              >
                {latest ? (
                  <img src={latest.dataUrl} alt={angle} className="absolute inset-0 w-full h-full object-cover rounded-xl" />
                ) : (
                  <>
                    <Camera size={18} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground capitalize">{angle}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Before/After comparison */}
        {beforePhoto && afterPhoto && beforePhoto.id !== afterPhoto.id && (
          <div>
            <p className="text-xs text-muted-foreground mb-3">Before vs After — {compareAngle} view</p>
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
              {/* After (base) */}
              <img src={afterPhoto.dataUrl} alt="after" className="absolute inset-0 w-full h-full object-cover" />
              {/* Before (clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img src={beforePhoto.dataUrl} alt="before" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 text-xs text-white">Before</div>
              </div>
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-xs text-white">After</div>
              {/* Slider */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white/80 cursor-col-resize"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white flex items-center justify-center">
                  <span className="text-black text-xs font-bold">⇔</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPos}
                onChange={e => setSliderPos(parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize"
              />
            </div>
          </div>
        )}

        {!beforePhoto && (
          <div className="text-center py-4">
            <p className="text-xs text-muted-foreground">Upload at least 2 photos to enable before/after comparison</p>
          </div>
        )}
      </motion.div>

      {/* Log Weight Modal */}
      <CustomModal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title="Log Weight"
        footer={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowLogModal(false)} className="flex-1 border-white/10 bg-white/5">Cancel</Button>
            <Button onClick={saveWeightLog} className="flex-1 bg-primary text-primary-foreground">Save Entry</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Date</label>
            <Input
              type="date"
              value={logDate}
              onChange={e => setLogDate(e.target.value)}
              className="bg-white/5 border-white/10 text-foreground"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Weight (kg)</label>
            <Input
              type="number"
              step="0.1"
              value={logWeight}
              onChange={e => setLogWeight(e.target.value)}
              placeholder="e.g. 80.5"
              className="bg-white/5 border-white/10 text-foreground"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Notes (optional)</label>
            <Input
              value={logNotes}
              onChange={e => setLogNotes(e.target.value)}
              placeholder="e.g. Morning weight, after workout..."
              className="bg-white/5 border-white/10 text-foreground"
            />
          </div>
        </div>
      </CustomModal>
    </div>
  );
}
