'use client';

import SubjectProvider from '@/auth/Perspective/View/Subject/Context';
import Scale from '@/Format/Scale';
import { Name } from '@/Name/Component';
import NameProvider from '@/Name/Context';
import { notFound } from 'next/navigation';
import { PropsWithChildren, useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { read } from '../Actions/read';
import ContactInfo from '../ContactInfo/Component';
import Household from '../Household/Component';
import Photo from '../Photo/Component';
import type Schema from '../Schema';
import Alerts from '../Student/Alerts/Component';

export default function Person({
  id,
  children
}: { id: number } & PropsWithChildren) {
  const [person, setPerson] = useState<Schema | null | undefined>(undefined);

  useEffect(() => {
    read(id).then(setPerson);
  }, [id]);

  if (person === undefined) return <Spinner />;

  if (!person) notFound();

  return (
    <SubjectProvider subject={person}>
      <NameProvider person={person}>
        <Stack direction="vertical" gap={3}>
          <Stack direction="horizontal" gap={2}>
            <Scale size={6}>
              <Photo />
            </Scale>
            <Name />
            <Alerts />
          </Stack>
          <ContactInfo />
          <Household household_id={person.household_id?.value} />
          {children}
        </Stack>
      </NameProvider>
    </SubjectProvider>
  );
}
