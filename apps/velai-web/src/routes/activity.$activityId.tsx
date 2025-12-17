import { ActivityDetails } from '@/features';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/activity/$activityId')({
  component: ActivityDetails,
});
