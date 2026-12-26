import { isRole } from '@/Person/Role';
import { notFound } from 'next/navigation';
import Component from './Component';
import { list } from './View/Actions';

export default async function Perspective({ role }: { role: string }) {
  if (isRole(role)) {
    const views = await list(role);
    console.log({ role, views });
    return <Component viewer={role} views={views.map((v) => v.toView())} />;
  }
  notFound();
}
