'use client';

import Entry from '@/Directory/Schema/Entry';
import Person from '@/Person/Schema';
import { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import { create } from './Actions/create';
import infer from './Actions/infer';
import Name from './Schema';

const name = createContext<Name | null>(null);

export function useName() {
  return useContext(name);
}

export default function NameProvider({
  children,
  person,
  entry
}: PropsWithChildren<{ person?: Person; entry?: Entry }>) {
  const value = useMemo(
    () => (person ? create(person) : entry ? infer(entry) : null),
    [person, entry]
  );
  return <name.Provider value={value}>{children}</name.Provider>;
}
