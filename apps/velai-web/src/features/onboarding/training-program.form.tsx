import {
  FieldInput,
  FieldSportType,
  FieldWeeklyPlan,
} from '@/components/fields';
import { StepHeader } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SportTypeEnum, TrainingProgramDto } from '@/lib/types';
import { useState } from 'react';
import { Control, useWatch } from 'react-hook-form';

export interface TrainingProgramFormProps {
  control: Control<TrainingProgramDto>;
  onSave: () => void;
}

export function TrainingProgramForm({
  control,
  onSave,
}: TrainingProgramFormProps) {
  const [step, setStep] = useState(1);
  const selectedSport = useWatch({ control, name: 'sport' });

  return (
    <Card className="bg-neutral-900 border border-neutral-800 p-6 space-y-6">
      {step === 1 && (
        <div className="space-y-4">
          <StepHeader step={1} title="Pilih Olahraga Anda" />
          <FieldSportType name="sport" control={control} />
          <Button className="mt-4 w-full" onClick={() => setStep(2)}>
            Lanjutkan
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <StepHeader step={2} title="Detail Latihan" />

          <FieldInput
            control={control}
            name="goal"
            label="Tujuan Latihan"
            placeholder="Contoh: endurance, marathon"
          />

          <div>
            {selectedSport === SportTypeEnum.CYCLING && (
              <FieldWeeklyPlan
                name="cycling_plan"
                control={control}
                label="Rencana Bersepeda Mingguan"
              />
            )}

            {selectedSport === SportTypeEnum.RUNNING && (
              <FieldWeeklyPlan
                name="running_plan"
                control={control}
                label="Rencana Berlari Mingguan"
              />
            )}
          </div>

          <div className="flex flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setStep(1)}
            >
              Kembali
            </Button>
            <Button onClick={onSave} className="flex-1">
              Simpan Program
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
