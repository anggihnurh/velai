import * as z from 'zod';

export enum SportTypeEnum {
  CYCLING = 'cycling',
  RUNNING = 'running',
}

export enum WorkoutTypeEnum {
  EASY = 'easy',
  INTERVAL = 'interval',
  TEMPO = 'tempo',
  HILL = 'hill',
  LONG = 'long',
  REST = 'rest',
  CADENCE = 'cadence',
}

export enum IntensityTypeEnum {
  ZONE_1 = 'zone_1',
  ZONE_2 = 'zone_2',
  ZONE_3 = 'zone_3',
  ZONE_4 = 'zone_4',
}

export const dailyPlanSchema = z.object({
  type: z.enum(WorkoutTypeEnum),
  duration: z.number(),
  intensity: z.enum(IntensityTypeEnum),
  notes: z.string(),
});

export const weeklyPlanSchema = z.object({
  monday: dailyPlanSchema,
  tuesday: dailyPlanSchema,
  wednesday: dailyPlanSchema,
  thursday: dailyPlanSchema,
  friday: dailyPlanSchema,
  saturday: dailyPlanSchema,
  sunday: dailyPlanSchema,
});

export const trainingProgramSchema = z.object({
  userId: z.string(),
  goal: z.string(),
  sport: z.enum(SportTypeEnum),
  cycling_plan: weeklyPlanSchema.optional(),
  running_plan: weeklyPlanSchema.optional(),
});

export type DailyPlanDto = z.infer<typeof dailyPlanSchema>;
export type WeeklyPlanDto = z.infer<typeof weeklyPlanSchema>;
export type TrainingProgramDto = z.infer<typeof trainingProgramSchema>;
