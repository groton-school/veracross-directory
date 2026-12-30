import Perspective from '@/auth/Perspective/Component/Loader';
import { isRole } from '@/Person/Role';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Spinner from 'react-bootstrap/esm/Spinner';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/config/perspectives/[role]'>) {
  const { role } = await params;

  if (!isRole(role)) notFound();

  return (
    <Suspense fallback={<Spinner />}>
      <Perspective viewer={role} />
    </Suspense>
  );
}
