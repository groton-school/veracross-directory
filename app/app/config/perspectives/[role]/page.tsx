import Perspective from '@/Perspective/Loader';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';
import { Suspense } from 'react';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/config/perspectives/[role]'>) {
  const { role } = await params;
  return (
    <Impersonate role="faculty">
      <Suspense>
        <Perspective role={role} />
      </Suspense>
    </Impersonate>
  );
}
