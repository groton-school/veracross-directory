'use client';

import { usePerson } from '@/Person/Context';
import { useEffect, useState } from 'react';
import { read } from '../Actions/read';

export default function Pronouns() {
  const [pronouns, setPronouns] = useState<string>();
  const { person } = usePerson();

  useEffect(() => {
    read(person).then((health) => {
      if (!health) return;
      setPronouns(health.pronouns?.value.description);
    });
  }, [person]);

  if (!pronouns) return null;

  return <span className="fs-sm">{pronouns}</span>;
}
