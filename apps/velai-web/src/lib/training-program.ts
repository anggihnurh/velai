import { useMutation, useQuery } from '@tanstack/react-query';
import { apiJSON } from './api-client';
import { useAuthStore } from './auth-store';

export type SportType = 'cycling' | 'running' | 'both';
export type WorkoutType =
  | 'easy'
  | 'interval'
  | 'tempo'
  | 'hill'
  | 'long'
  | 'rest'
  | 'cadence';

export interface DailyWorkout {
  type: WorkoutType;
  duration: number; // in minutes
  intensity: string; // e.g., "Zone 2", "Easy pace"
  notes?: string;
}

export interface WeeklyPlan {
  monday: DailyWorkout;
  tuesday: DailyWorkout;
  wednesday: DailyWorkout;
  thursday: DailyWorkout;
  friday: DailyWorkout;
  saturday: DailyWorkout;
  sunday: DailyWorkout;
}

export interface CyclingZones {
  ftp: number;
  zone1: [number, number];
  zone2: [number, number];
  zone3: [number, number];
  zone4: [number, number];
  zone5: [number, number];
}

export interface RunningZones {
  easy_pace: string; // e.g., "5:30-6:00"
  tempo_pace: string;
  interval_pace: string;
}

export interface TrainingProgram {
  user_id?: string;
  sport: SportType;
  cycling_plan?: WeeklyPlan;
  running_plan?: WeeklyPlan;
  cycling_zones?: CyclingZones;
  running_zones?: RunningZones;
  goal: string;
  target_event?: string;
  weekly_volume: number; // in hours
}

export async function saveTrainingProgram(
  program: TrainingProgram
): Promise<TrainingProgram> {
  const userId = useAuthStore.getState().user?.id;

  if (!userId) {
    throw new Error('User not authenticated');
  }

  return apiJSON<TrainingProgram>('/api/training-program', {
    method: 'POST',
    body: JSON.stringify({
      ...program,
      user_id: userId.toString(),
    }),
  });
}

export async function getTrainingProgram(): Promise<TrainingProgram> {
  const userId = useAuthStore.getState().user?.id;

  if (!userId) {
    throw new Error('User not authenticated');
  }

  return apiJSON<TrainingProgram>(`/api/training-program?user_id=${userId}`);
}

export async function updateTrainingProgram(
  program: TrainingProgram
): Promise<TrainingProgram> {
  const userId = useAuthStore.getState().user?.id;

  if (!userId) {
    throw new Error('User not authenticated');
  }

  return apiJSON<TrainingProgram>('/api/training-program', {
    method: 'PUT',
    body: JSON.stringify({
      ...program,
      user_id: userId.toString(),
    }),
  });
}

export function useTrainingProgram() {
  return useQuery({
    queryKey: ['training-program'],
    queryFn: getTrainingProgram,
    staleTime: Infinity, // Training program rarely changes
    retry: false, // Don't retry if not found (user hasn't set up yet)
  });
}

export function useSaveTrainingProgram() {
  return useMutation({
    mutationFn: saveTrainingProgram,
  });
}

export function useUpdateTrainingProgram() {
  return useMutation({
    mutationFn: updateTrainingProgram,
  });
}
