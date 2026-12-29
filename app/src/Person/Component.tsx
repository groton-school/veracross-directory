'use client';

import { Profile } from '@/Format/Profile';
import { Identifier } from '@/lib/Identifier';
import { notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import { read } from './Actions';
import ContactInfo from './ContactInfo/Component';
import Context from './Context';
import Household from './Household/Component';
import Schema from './Schema';
import Alerts from './Student/Alerts/Component';

export default function Person({ id }: Identifier) {
  const [person, setPerson] = useState<Schema | null | undefined>(undefined);

  useEffect(() => {
    read(id).then(setPerson);
  }, [id]);

  if (person === undefined) {
    return <Spinner />;
  } else if (person) {
    return (
      <Context person={person}>
        <Profile alerts={<Alerts />}>
          <ContactInfo />
          <Household />
        </Profile>
      </Context>
    );
  } else {
    notFound();
  }
}
