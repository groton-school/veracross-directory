'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import Schema from '../Schema';

type ACL = { perspective: Schema };

const perspective = createContext<ACL | null>(null);

export function usePerspective() {
  const context = useContext(perspective);
  if (!context) {
    throw new Error('usePerspective must be used within Perspective');
  }
  return context;
}

export default function Perspective({
  children,
  ...value
}: PropsWithChildren<ACL>) {
  return <perspective.Provider value={value}>{children}</perspective.Provider>;
}
