import { VelaiLogo } from '@/components/logo';
import { useAuthStore } from '@/lib';
import { useSaveTrainingProgram } from '@/lib/training-program';
import { SportTypeEnum, TrainingProgramDto } from '@/lib/types';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { TrainingProgramForm } from './training-program.form';

export function Onboarding() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { mutate: saveProgram, isPending } = useSaveTrainingProgram();

  const { control } = useForm<TrainingProgramDto>({
    defaultValues: {
      sport: SportTypeEnum.CYCLING,
    },
  });

  const handleSubmit = () => {
    const program = {
      user_id: String(user?.id),
    };
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <VelaiLogo size="md" className="mb-4" />
          <h1 className="text-3xl font-bold text-white mb-2">
            Selamat Datang di Velai!
          </h1>
          <p className="text-neutral-400 text-sm">
            Mari atur program latihan Anda untuk wawasan AI yang dipersonalisasi
          </p>
        </div>
        <TrainingProgramForm control={control} onSave={handleSubmit} />
      </div>
    </div>
  );
}
