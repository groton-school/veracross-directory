'use client';

import { createContext, PropsWithChildren, useContext, useMemo } from 'react';
import { Subject } from './Schema.server';

type Value = { subject: Subject };

const subjectContext = createContext<Value | null>(null);

export function useSubject() {
  const context = useContext(subjectContext);
  if (!context) {
    throw new Error('useSubject must be used within SubjectProvider');
  }
  return context;
}

export default function SubjectProvider({
  children,
  subject
}: PropsWithChildren<Value>) {
  const value = useMemo(() => ({ subject }), [subject]);
  return (
    <subjectContext.Provider value={value}>{children}</subjectContext.Provider>
  );
}
