'use server';

import type { User } from '@groton/authjs-veracross-provider';
import { cache } from 'react';
import { read } from './read.server';

async function _user() {
  const session = await read();

  if (!session?.user) return null;

  const { id, email, name, roles } = session.user;
  return { id, email, name, roles } as User;
}

export const user = cache(_user);
