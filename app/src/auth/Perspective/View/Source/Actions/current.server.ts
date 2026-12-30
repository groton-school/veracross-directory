import 'server-only';

import * as View from '@/auth/Perspective/View/Actions/current.server';
import { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import { cache } from 'react';
import Source from '../Schema';

async function _current(
  name: string,
  subject: Subject
): Promise<Source | null> {
  const view = await View.current(subject);
  if (view) {
    return view.sources[name];
  }
  return null;
}

export const current = cache(_current);
