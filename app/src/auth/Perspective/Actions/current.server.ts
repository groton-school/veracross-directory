import 'server-only';

import * as Session from '@/auth/Session/Actions/user.server';
import { cache } from 'react';
import { read } from './read.server';

async function _current() {
  const user = await Session.user();
  if (user) {
    return await read(user);
  }
  return null;
}

export const current = cache(_current);
