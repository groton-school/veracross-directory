'use client';

import { useSession } from '@/auth/Session/Context/Provider';
import { Centered } from '@/Format/Centered';
import { ProgressSpinner } from '@/Format/ProgressSpinner';
import { unauthorized } from 'next/navigation';
import { PropsWithChildren } from 'react';
import { ProgressBar } from 'react-bootstrap';
import { usePerspective } from './Hook';
import Provider from './Provider';

export default function Perspective({ children }: PropsWithChildren) {
  const { user } = useSession();

  const perspective = usePerspective(user);
  switch (perspective.status) {
    case 'error':
      throw new Error('Could not load perspective context', {
        cause: { error: perspective.error }
      });
    case 'loading':
      return <ProgressSpinner message="Preparing authorization…" />;
    case 'loaded':
      if (perspective.value) {
        return <Provider perspective={perspective.value}>{children}</Provider>;
      }
      unauthorized();
  }
}
