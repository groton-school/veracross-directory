import 'server-only';

import { apply } from '@/auth/Perspective/Actions/apply.server';
import * as Perspective from '@/auth/Perspective/Actions/current.server';
import { cache } from 'react';
import { Subject } from '../Schema/Subject.server';

async function _current(subject: Subject) {
  const perspective = await Perspective.current();
  if (perspective) {
    return apply(perspective, subject);
  }
  return null;
}

export const current = cache(_current);
