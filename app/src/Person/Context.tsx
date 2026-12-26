'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import Schema from './Schema';

type Value = { person: Schema };

const person = createContext<Value | null>(null);

export function usePerson() {
  const context = useContext(person);
  if (!context) {
    throw new Error('usePerspective must be used within Perspective');
  }
  return context;
}

export default function Person({
  children,
  ...value
}: PropsWithChildren<Value>) {
  return <person.Provider value={value}>{children}</person.Provider>;
}
