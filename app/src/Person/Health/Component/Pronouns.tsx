'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useEffect, useState } from 'react';
import read from '../Actions/read.boilerplate';
import Schema from '../Schema.boilerplate';

type Props = { data?: Schema };

export default function Pronouns({ data }: Props) {
  const [pronouns, setPronouns] = useState<string | null | undefined>(
    data?.pronouns?.value.description
  );
  const { subject } = useSubject();

  useEffect(() => {
    if (data) return;
    read(subject).then((health) => {
      if (!health) return;
      setPronouns(health.pronouns?.value.description);
    });
  }, [subject]);

  if (!pronouns) return null;

  return <span className="fs-sm">{pronouns}</span>;
}
