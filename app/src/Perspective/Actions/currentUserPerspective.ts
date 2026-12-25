'use server';

import { auth } from '@/auth';
import { isRole } from '@/Role';
import Perspective from '../Schema';
import { list } from '../View/Actions/list';

export async function currentUserPerspective(): Promise<Perspective | null> {
  const session = await auth();
  return (
    await Promise.all(
      session?.user.roles?.map(async (role) =>
        isRole(role) ? await list(role) : null
      ) || []
    )
  )
    .filter((views) => !!views)
    .reduce((perspective: Perspective | null, views) => {
      if (perspective) {
        views.forEach((view) => {
          const [subject] = view.subjects;
          perspective[subject] = perspective[subject]?.merge(view) || view;
        });
        return perspective;
      }
      return Object.fromEntries(
        views.map((view) => {
          const [subject] = view.subjects;
          return [subject, view];
        })
      );
    }, null);
}
