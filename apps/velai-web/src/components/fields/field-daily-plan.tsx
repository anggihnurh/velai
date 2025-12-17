import { IntensityTypeEnum, WorkoutTypeEnum } from '@/lib/types';
import { Control, FieldValues, Path } from 'react-hook-form';
import { FieldInput } from './field-input';
import { FieldSelect, SelectOption } from './field-select';

export interface FieldDailyPlanProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  dayLabel: string;
}

const workoutTypeOptions: SelectOption[] = [
  { value: WorkoutTypeEnum.EASY, label: 'Easy' },
  { value: WorkoutTypeEnum.INTERVAL, label: 'Interval' },
  { value: WorkoutTypeEnum.TEMPO, label: 'Tempo' },
  { value: WorkoutTypeEnum.HILL, label: 'Hill' },
  { value: WorkoutTypeEnum.LONG, label: 'Long' },
  { value: WorkoutTypeEnum.REST, label: 'Rest' },
  { value: WorkoutTypeEnum.CADENCE, label: 'Cadence' },
];

const intensityOptions: SelectOption[] = [
  { value: IntensityTypeEnum.ZONE_1, label: 'Zone 1' },
  { value: IntensityTypeEnum.ZONE_2, label: 'Zone 2' },
  { value: IntensityTypeEnum.ZONE_3, label: 'Zone 3' },
  { value: IntensityTypeEnum.ZONE_4, label: 'Zone 4' },
];

export function FieldDailyPlan<TFieldValues extends FieldValues>({
  name,
  control,
  dayLabel,
}: FieldDailyPlanProps<TFieldValues>) {
  return (
    <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-4 space-y-4">
      <h4 className="text-sm font-medium text-white">{dayLabel}</h4>
      
      <FieldSelect
        name={`${name}.type` as Path<TFieldValues>}
        control={control}
        label="Tipe Latihan"
        options={workoutTypeOptions}
        placeholder="Pilih tipe"
      />

      <FieldInput
        name={`${name}.duration` as Path<TFieldValues>}
        control={control}
        label="Durasi (menit)"
        placeholder="60"
        type="number"
      />

      <FieldSelect
        name={`${name}.intensity` as Path<TFieldValues>}
        control={control}
        label="Intensitas"
        options={intensityOptions}
        placeholder="Pilih zona"
      />

      <FieldInput
        name={`${name}.notes` as Path<TFieldValues>}
        control={control}
        label="Catatan"
        placeholder="Catatan tambahan..."
      />
    </div>
  );
}
