'use client';

import { useSession } from '@/auth/Session/Provider';
import { PropsWithChildren, Suspense } from 'react';
import Context from './Perspective/Context';
import Skeleton from './Skeleton';

export default function Authorization({ children }: PropsWithChildren) {
  const { user } = useSession();
  if (user) {
    return (
      <Suspense fallback={<Skeleton />}>
        <Context user={user}>{children}</Context>
      </Suspense>
    );
  }
  return null;
}
