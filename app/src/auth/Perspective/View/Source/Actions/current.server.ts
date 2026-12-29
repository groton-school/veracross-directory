import 'server-only';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import * as View from '@/auth/Perspective/View/Actions/current.server';
import { cache } from 'react';

async function _current(name: string, person: MinimalPerson) {
  const view = await View.current(person);
  if (view) {
    return view.sources[name];
  }
  return null;
}

export const current = cache(_current);
