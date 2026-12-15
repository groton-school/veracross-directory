'use client';

import { PropsWithChildren, useEffect } from 'react';

interface Props extends PropsWithChildren {
  message?: string;
  value?: unknown;
}

export function Debug({ message, value, children }: Props) {
  if (process.env.DEBUG === 'true') {
    useEffect(() => console.log(message, value));
  }
  return <>{children}</>;
}
