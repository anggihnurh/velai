import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';

import type { AuthStore } from '../lib';

export interface RouteContext {
  auth: AuthStore;
}

export const Route = createRootRouteWithContext<RouteContext>()({
  component: () => <Outlet />,
});
