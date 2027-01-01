'use client';

import { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import Person from './Schema';

type Value = { person: Person };

const personContext = createContext<Value | null>(null);

export function usePerson() {
  const context = useContext(personContext);
  if (!context) {
    throw new Error('usePerson must be used within PersonProvider');
  }
  return context;
}

export default function PersonProvider({
  children,
  person
}: PropsWithChildren<Value>) {
  const value = useMemo(() => ({ person }), [person]);
  return (
    <personContext.Provider value={value}>{children}</personContext.Provider>
  );
}
