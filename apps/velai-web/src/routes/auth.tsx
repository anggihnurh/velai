import { AuthScreen } from '@/features';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/auth')({
  component: AuthScreen,
});
