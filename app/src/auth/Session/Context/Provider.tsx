'use client';

import { User } from '@groton/authjs-veracross-provider';
import { createContext, PropsWithChildren, useContext } from 'react';

type AuthenticatedUser = { user: User };

const session = createContext<AuthenticatedUser | null>(null);

export function useSession() {
  const context = useContext(session);
  if (!context) {
    throw new Error('useSession must be used within Session');
  }
  return context;
}

export default function Session({
  user,
  children
}: PropsWithChildren<AuthenticatedUser>) {
  return <session.Provider value={{ user }}>{children}</session.Provider>;
}
