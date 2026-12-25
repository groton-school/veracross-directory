'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import Schema from './Schema';

type Value = { person: Schema };

const context = createContext<Value | null>(null);

export function usePerson() {
  const perspective = useContext(context);
  if (!perspective) {
    throw new Error('usePerspective must be used within Perspective');
  }
  return perspective;
}

export default function Person({ person, children }: PropsWithChildren<Value>) {
  return <context.Provider value={{ person }}>{children}</context.Provider>;
}
