import 'server-only';

import { cache } from 'react';
import { read } from './read.server';

async function _user() {
  const session = await read();
  return session?.user;
}

export const user = cache(_user);
