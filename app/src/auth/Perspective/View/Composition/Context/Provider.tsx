'use client';

import { createContext, PropsWithChildren, useContext } from 'react';
import Schema from '../Schema';

type ACL = { view: Schema };

const composition = createContext<ACL | null>(null);

export function useView() {
  const context = useContext(composition);
  if (!context) {
    throw new Error('useView must be used within View');
  }
  return context;
}

export default function View({ children, ...value }: PropsWithChildren<ACL>) {
  return <composition.Provider value={value}>{children}</composition.Provider>;
}
