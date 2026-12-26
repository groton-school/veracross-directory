'use server';

import { isRole } from '@/Person/Role';
import { User } from '@groton/authjs-veracross-provider';
import Perspective from './Model.server';
import { list } from './View/Actions';

export async function read(user: User) {
  if (user.roles) {
    const perspective = new Perspective(user.roles.filter(isRole));
    (await Promise.all(perspective.viewer.map((role) => list(role)))).forEach(
      (views) => views.forEach((view) => perspective.add(view))
    );
    return perspective.toSchema();
  }

  return null;
}
