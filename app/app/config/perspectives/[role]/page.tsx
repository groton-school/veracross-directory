import Perspective from '@/auth/Perspective/Component/Loader';
import { isRole } from '@/Person/Role';
import { capitalCase } from 'change-case';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Spinner from 'react-bootstrap/esm/Spinner';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/config/perspectives/[role]'>) {
  const { role } = await params;
  const viewer = capitalCase(role);

  if (!isRole(viewer)) notFound();

  return (
    <Suspense fallback={<Spinner />}>
      <Perspective viewer={viewer} />
    </Suspense>
  );
}
