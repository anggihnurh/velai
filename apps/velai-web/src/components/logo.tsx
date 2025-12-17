import { cn } from '@/lib/utils';

interface VelaiLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function VelaiLogo({ size = 'md', className }: VelaiLogoProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center bg-linear-to-br from-blue-500 to-blue-600 shadow-lg',
        {
          'w-10 h-10 rounded-lg': size === 'sm',
          'w-16 h-16 rounded-2xl': size === 'md',
          'w-20 h-20 rounded-2xl': size === 'lg',
          'w-24 h-24 rounded-2xl': size === 'xl',
        },
        className
      )}
    >
      <svg
        className={cn('text-white', {
          'w-6 h-6': size === 'sm',
          'w-10 h-10': size === 'md',
          'w-12 h-12': size === 'lg',
          'w-16 h-16': size === 'xl',
        })}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    </div>
  );
}

export function StravaLogo() {
  return (
    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mx-auto">
      <svg
        className="w-6 h-6 text-orange-600"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
      </svg>
    </div>
  );
}
