import { Onboarding } from '@/features/onboarding/onboarding';
import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/onboarding')({
  beforeLoad: async ({ context }) => {
    // Check authentication
    const { isAuthenticated, accessToken } = context.auth;

    if (!isAuthenticated || !accessToken) {
      throw redirect({ to: '/auth' });
    }
  },
  component: Onboarding,
});
