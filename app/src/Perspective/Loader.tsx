import { isRole } from '@/Role';
import { notFound } from 'next/navigation';
import Component from './Component';
import { list } from './View/Actions/list';

export default async function Perspective({ role }: { role: string }) {
  if (isRole(role)) {
    const views = await list(role);
    return <Component viewer={role} views={views.map((v) => v.toSchema())} />;
  }
  notFound();
}
