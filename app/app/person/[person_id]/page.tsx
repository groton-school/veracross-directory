import Authorization from '@/auth/Loader';
import Session from '@/auth/Session/Loader';
import SessionSkeleton from '@/auth/Session/Skeleton';
import Person from '@/Person/Loader';
import PersonSkeleton from '@/Person/Skeleton';
import { Suspense } from 'react';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/person/[person_id]'>) {
  const { person_id } = await params;
  const id = parseInt(person_id);
  return (
    <Suspense fallback={<SessionSkeleton />}>
      <Session>
        <Authorization>
          <Suspense fallback={<PersonSkeleton />}>
            <Person id={id} />
          </Suspense>
        </Authorization>
      </Session>
    </Suspense>
  );
}
