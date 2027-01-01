'use client';

import {
  createContext,
  PropsWithChildren,
  ReactNode,
  useContext,
  useMemo
} from 'react';

type Value = {
  map: Partial<
    Record<string, { name: string; label?: string; component?: ReactNode }>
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
  map
}: PropsWithChildren<Value>) {
  const value = useMemo(() => ({ map }), [map]);
  return <binding.Provider value={value}>{children}</binding.Provider>;
}
