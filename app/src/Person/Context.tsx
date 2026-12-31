'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import Person from './Schema';

type Value = { person: Person };

const person = createContext<Value | null>(null);

export function usePerson() {
  const context = useContext(person);
  if (!context) {
    throw new Error('usePerson must be used within PersonProvider');
  }
  return context;
}

export default function PersonProvider({
  children,
  ...value
}: PropsWithChildren<Value>) {
  return <person.Provider value={value}>{children}</person.Provider>;
}
