'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useEffect, useState } from 'react';
import read from '../../Actions/read.boilerplate';
import Schema from '../../Schema.boilerplate';

import './styles.scss';

import { PlaceholderStyle } from '@/lib/Settings';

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

  if (pronouns === null) return null;

  return (
    <span
      className={`pronouns${pronouns === undefined ? ` ${PlaceholderStyle} col-xs-1` : ''}`}
    >
      {pronouns ?? null}
    </span>
  );
}
