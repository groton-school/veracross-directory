'use client';

import { User } from '@groton/authjs-veracross-provider';
import { createContext, PropsWithChildren, useContext } from 'react';

type AuthenticatedUser = { user: User };

const authentication = createContext<AuthenticatedUser | null>(null);

export function useSession() {
  const session = useContext(authentication);
  if (!session) {
    throw new Error('useSession must be used within Session');
  }
  return session;
}

export default function Session({
  user,
  children
}: PropsWithChildren<AuthenticatedUser>) {
  return (
    <authentication.Provider value={{ user }}>
      {children}
    </authentication.Provider>
  );
}
