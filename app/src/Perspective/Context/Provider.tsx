'use server';

import { createContext, PropsWithChildren, useContext } from 'react';
import Schema from '../Schema';

type Value = { perspective: Schema };

const context = createContext<Value | null>(null);

export function usePerspective() {
  const perspective = useContext(context);
  if (!perspective) {
    throw new Error('usePerspective must be used within Perspective');
  }
  return perspective;
}

export default function Perspective({
  perspective,
  children
}: PropsWithChildren<Value>) {
  return (
    <context.Provider value={{ perspective }}>{children}</context.Provider>
  );
}
