import { StravaLogo, VelaiLogo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { useStravaAuth } from '@/lib/strava';

export function AuthScreen() {
  const { mutate: connectStrava, isPending } = useStravaAuth();

  const handleConnect = () => {
    connectStrava();
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-neutral-950 p-4">
      {/* Logo/Brand Section */}
      <div className="mb-8 text-center">
        <VelaiLogo size="md" />
        <h1 className="text-3xl font-bold text-white mb-2">Velai</h1>
        <p className="text-neutral-400 text-sm">AI pendamping latihanmu</p>
      </div>

      {/* Auth Card */}
      <Card className="w-full max-w-md border-neutral-800 bg-neutral-900">
        <CardHeader className="space-y-3 pb-6">
          <StravaLogo />
          <CardTitle className="text-center text-2xl text-white">
            Hubungkan dengan Strava
          </CardTitle>
          <CardDescription className="text-center text-base text-neutral-400">
            Masuk dengan akun Strava Anda untuk mulai menganalisis aktivitas
            dengan AI
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleConnect}
            disabled={isPending}
            className="w-full bg-orange-600 hover:bg-orange-700 font-semibold transition-colors"
          >
            {isPending ? (
              <div className="flex items-center gap-2">
                <Spinner />
                Menghubungkan...
              </div>
            ) : (
              <span>Hubungkan dengan Strava</span>
            )}
          </Button>

          <div className="pt-4 border-t border-neutral-800">
            <div className="flex items-start gap-3 text-sm text-neutral-400">
              <svg
                className="w-5 h-5 text-neutral-500 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <div>
                <p className="font-medium text-white mb-1">Aman & Terpercaya</p>
                <p className="text-xs leading-relaxed">
                  Kami hanya mengakses data aktivitas Anda untuk memberikan
                  wawasan latihan AI yang dipersonalisasi. Kredensial Anda tidak
                  pernah disimpan.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
