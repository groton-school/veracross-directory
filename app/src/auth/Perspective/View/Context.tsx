'use client';

import { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import Schema from './Schema';

type Value = {
  view: Schema;
};

const view = createContext<Value | null>(null);

export function useView() {
  const context = useContext(view);
  if (!context) {
    throw new Error('useView must be used within ViewProvider');
  }
  return context;
}

export default function ViewProvider({
  children,
  view: _view
}: PropsWithChildren<Value>) {
  const value = useMemo(() => ({ view: _view }), [_view]);
  return <view.Provider value={value}>{children}</view.Provider>;
}
