'use client';

import Scale from '@/Format/Scale';
import type { Identifier } from '@/lib/Identifier';
import { notFound } from 'next/navigation';
import { PropsWithChildren, useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { read } from './Actions';
import ContactInfo from './ContactInfo/Component';
import PersonProvider from './Context';
import Pronouns from './Health/Component/Pronouns';
import Household from './Household/Component';
import NamePronunciation from './NamePronunciation/Component';
import Photo from './Photo/Component';
import type Schema from './Schema';
import { XProp } from './Schema/XProp';
import Alerts from './Student/Alerts/Component';

export default function Person({
  id,
  children
}: Identifier & PropsWithChildren) {
  const [person, setPerson] = useState<Schema | null | undefined>(undefined);

  useEffect(() => {
    read(id).then(setPerson);
  }, [id]);

  if (person === undefined) {
    return <Spinner />;
  } else if (person) {
    return (
      <PersonProvider person={person}>
        <Stack direction="vertical" gap={3}>
          <Stack direction="horizontal" gap={2}>
            <Scale size={3}>
              <Photo />
            </Scale>
            <div>
              <h1>{person[XProp.FormalName]?.value}</h1>
              <Pronouns />
            </div>
            <Scale size={1.5}>
              <NamePronunciation />
            </Scale>
            <Alerts />
          </Stack>
          <ContactInfo />
          <Household />
          {children}
        </Stack>
      </PersonProvider>
    );
  } else {
    notFound();
  }
}
