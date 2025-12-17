import { Home } from '@/features';
import { exchangeStravaToken } from '@/lib/strava';
import { getTrainingProgram } from '@/lib/training-program';
import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  beforeLoad: async ({ context, location }) => {
    const params = new URLSearchParams(location.search);
    const code = params.get('code');
    const error = params.get('error');

    // Handle Strava error (user cancelled)
    if (error === 'access_denied') {
      throw redirect({ to: '/auth' });
    }

    // If we have a code, exchange it for tokens
    if (code) {
      try {
        const tokenData = await exchangeStravaToken(code);
        context.auth.login(tokenData);
      } catch (err) {
        console.error('Token exchange error details:', err);
        throw redirect({ to: '/auth' });
      }

      // Redirect to clean URL after successful exchange (outside try/catch)
      throw redirect({ to: '/' });
    }

    // Check authentication using Zustand store
    const { isAuthenticated, accessToken } = context.auth;

    if (!isAuthenticated || !accessToken) {
      throw redirect({ to: '/auth' });
    }

    // Check if user has completed onboarding (training program setup)
    try {
      await getTrainingProgram();
      // Training program exists, continue to home
    } catch {
      // Training program not found, redirect to onboarding
      throw redirect({ to: '/onboarding' });
    }
  },
  component: Home,
});
