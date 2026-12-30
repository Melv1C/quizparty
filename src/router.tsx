import { createRouter } from '@tanstack/react-router';
import { getGlobalStartContext } from '@tanstack/react-start';
import * as z from 'zod';

import { NotFound } from '@/components/layout/not-found';
import { PageLoading } from '@/components/layout/page-loading';
import { RouteError } from '@/components/layout/route-error';

import { routeTree } from './routeTree.gen';

// WARNING: Zod tries `new Function` for each schema otherwise, which breaks the Content-Security-Policy
z.config({ jitless: true });

export function getRouter() {
  return createRouter({
    routeTree,
    ssr: { nonce: getGlobalStartContext()?.nonce },
    scrollRestoration: true,
    defaultStaleReloadMode: 'blocking',
    defaultPendingComponent: PageLoading,
    defaultNotFoundComponent: NotFound,
    defaultErrorComponent: RouteError,
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
