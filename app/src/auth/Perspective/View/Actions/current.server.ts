import 'server-only';

import { apply } from '@/auth/Perspective/Actions/apply.server';
import * as Perspective from '@/auth/Perspective/Actions/current.server';
import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { cache } from 'react';

async function _current(person: MinimalPerson) {
  const perspective = await Perspective.current();
  if (perspective) {
    return apply(perspective, person);
  }
  return null;
}

export const current = cache(_current);
