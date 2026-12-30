'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import type Binding from './Schema.server';

type Value = {
  map: Partial<
    Record<string, Pick<Binding<any>, 'name' | 'label' | 'component'>>
  >;
};

const binding = createContext<Value | null>(null);

export function useBinding() {
  const context = useContext(binding);
  if (!context) {
    throw new Error('useBinding must be used within BindingProvider');
  }
  return context;
}

export default function BindingProvider({
  children,
  ...value
}: PropsWithChildren<Value>) {
  return <binding.Provider value={value}>{children}</binding.Provider>;
}
