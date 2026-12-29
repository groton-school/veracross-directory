import Perspective from '@/auth/Perspective/Component';
import { isRole } from '@/Person/Role';
import { notFound } from 'next/navigation';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/config/perspectives/[role]'>) {
  const { role } = await params;
  if (isRole(role)) {
    return <Perspective viewer={role} />;
  } else {
    notFound();
  }
}
