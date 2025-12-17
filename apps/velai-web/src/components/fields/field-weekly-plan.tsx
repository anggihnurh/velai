import { Control, FieldValues, Path } from 'react-hook-form';
import { FieldDailyPlan } from './field-daily-plan';
import { FieldDescription, FieldLabel } from '../ui/field';

export interface FieldWeeklyPlanProps<TFieldValues extends FieldValues> {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
}

const daysOfWeek = [
  { key: 'monday', label: 'Senin' },
  { key: 'tuesday', label: 'Selasa' },
  { key: 'wednesday', label: 'Rabu' },
  { key: 'thursday', label: 'Kamis' },
  { key: 'friday', label: 'Jumat' },
  { key: 'saturday', label: 'Sabtu' },
  { key: 'sunday', label: 'Minggu' },
] as const;

export function FieldWeeklyPlan<TFieldValues extends FieldValues>({
  name,
  control,
  label,
}: FieldWeeklyPlanProps<TFieldValues>) {
  return (
    <div className="space-y-4">
      {label && (
        <FieldLabel className="font-semibold text-white">{label}</FieldLabel>
      )}
      <FieldDescription>
        Isi dengan lengkap agar analisa semakin akurat.
      </FieldDescription>

      <div className="space-y-4">
        {daysOfWeek.map(({ key, label: dayLabel }) => (
          <FieldDailyPlan
            key={key}
            name={`${name}.${key}` as Path<TFieldValues>}
            control={control}
            dayLabel={dayLabel}
          />
        ))}
      </div>
    </div>
  );
}
