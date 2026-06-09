import type { WeightLog } from '../types';
import { useAppStore } from '../store/useAppStore';

export const weightService = {
  getWeightLogs(): WeightLog[] {
    return useAppStore.getState().weightLogs;
  },

  getLatestWeight(): number | null {
    const logs = weightService.getWeightLogs();
    if (logs.length === 0) return null;
    return [...logs].sort((a, b) => b.date.localeCompare(a.date))[0].weight;
  },

  getWeightTrend(): 'up' | 'down' | 'stable' {
    const logs = [...weightService.getWeightLogs()]
      .sort((a, b) => b.date.localeCompare(a.date));
    if (logs.length < 2) return 'stable';
    const diff = logs[0].weight - logs[1].weight;
    if (diff < -0.2) return 'down';
    if (diff > 0.2) return 'up';
    return 'stable';
  },

  getChartData() {
    return weightService.getWeightLogs().map(log => ({
      date: log.date,
      weight: log.weight,
      label: new Date(log.date).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' }),
    }));
  },

  addLog(weight: number, date: string, notes?: string): WeightLog {
    const log: WeightLog = {
      id: `wl_${Date.now()}`,
      date,
      weight,
      notes,
    };
    useAppStore.getState().addWeightLog(log);
    return log;
  },
};
