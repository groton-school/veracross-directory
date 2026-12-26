'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import Schema from './Perspective/Schema';

type ACL = { perspective: Schema };

const authorization = createContext<ACL | null>(null);

export function useAuthorization() {
  const perspective = useContext(authorization);
  if (!perspective) {
    throw new Error('usePerspective must be used within Perspective');
  }
  return perspective;
}

export default function Authorization({
  perspective,
  children
}: PropsWithChildren<ACL>) {
  return (
    <authorization.Provider value={{ perspective }}>
      {children}
    </authorization.Provider>
  );
}
