'use client';

import { usePerspective } from '@/auth/Perspective/Context/Provider';
import { Centered } from '@/Format/Centered';
import { ProgressSpinner } from '@/Format/ProgressSpinner';
import { usePerson } from '@/Person/Context';
import { forbidden } from 'next/navigation';
import { PropsWithChildren, useEffect, useState } from 'react';
import { ProgressBar, Spinner } from 'react-bootstrap';
import { apply } from '../Actions';
import Composition from '../Schema';
import Provider from './Provider';

export default function View({ children }: PropsWithChildren) {
  const { perspective } = usePerspective();
  const { person } = usePerson();
  const [view, setView] = useState<Composition | null | undefined>(undefined);

  useEffect(() => {
    apply(perspective, person).then(setView);
  }, [perspective, person]);

  if (view === undefined) {
    return <ProgressSpinner message="Preparing personal information…" />;
  } else if (view) {
    return <Provider view={view}>{children}</Provider>;
  }
  forbidden();
}
