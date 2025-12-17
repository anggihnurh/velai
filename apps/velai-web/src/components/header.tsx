import { useAuthStore } from '@/lib';
import { useNavigate } from '@tanstack/react-router';
import { VelaiLogo } from './logo';

export function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate({ to: '/auth' });
  };

  return (
    <div className="sticky top-0 bg-neutral-900 border-b border-neutral-800 z-10">
      <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <VelaiLogo size="sm" />
          <div>
            <h1 className="text-xl font-bold text-white">Aktivitas</h1>
            <p className="text-sm text-neutral-400">
              Halo, {user?.firstname}! 👋
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-red-400 hover:bg-neutral-800 rounded-lg transition-colors border border-neutral-700"
        >
          Keluar
        </button>
      </div>
    </div>
  );
}

export interface StepHeaderProps {
  step: number;
  title: string;
}

export function StepHeader({ step, title }: StepHeaderProps) {
  return (
    <div className="flex items-center gap-2 mb-6">
      <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
        <span className="text-xl text-white">{step}</span>
      </div>
      <h2 className="text-xl font-semibold text-white">{title}</h2>
    </div>
  );
}
