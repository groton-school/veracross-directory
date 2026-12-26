import Perspective from '@/auth/Perspective/Loader';
import PerspectiveSkeleton from '@/auth/Perspective/Skeleton';
import Session from '@/auth/Session/Loader';
import SessionSkeleton from '@/auth/Session/Skeleton';
import { Suspense } from 'react';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/config/perspectives/[role]'>) {
  const { role } = await params;
  return (
    <Suspense fallback={<SessionSkeleton />}>
      <Session>
        <Suspense fallback={<PerspectiveSkeleton />}>
          <Perspective role={role} />
        </Suspense>
      </Session>
    </Suspense>
  );
}
