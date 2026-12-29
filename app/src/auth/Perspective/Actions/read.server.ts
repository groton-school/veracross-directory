import 'server-only';

import { isRole } from '@/Person/Role';
import type { User } from '@groton/authjs-veracross-provider';
import { cache } from 'react';
import type Perspective from '../Schema.server';
import * as View from '../View/Actions/list';
import { add } from './add.server';

async function _read(user: User) {
  if (user.roles) {
    const perspective: Perspective = {
      viewers: user.roles.filter(isRole),
      subjects: {}
    };
    (
      await Promise.all(perspective.viewers.map((role) => View.list(role)))
    ).forEach((views) => views.forEach((view) => add(perspective, view)));
    return perspective;
  }

  return null;
}

export const read = cache(_read);
