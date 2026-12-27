'use client';

import { Email } from '@/Format/Email';
import { Labeled } from '@/Format/Labeled';
import { Phone } from '@/Format/Phone';
import { Identifier } from '@/lib/Identifier';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { usePerson } from '../Context';
import { read } from './Actions';
import Schema from './Schema';

export default function ContactInfo({ id }: Identifier) {
  const { person } = usePerson();
  const [contactInfo, setContactInfo] = useState<Schema | null | undefined>(
    undefined
  );

  useEffect(() => {
    read(id).then(setContactInfo);
  }, [id]);

  if (contactInfo === undefined) {
    return <Spinner />;
  } else if (contactInfo) {
    return (
      <Stack direction="vertical" gap={2}>
        <Labeled visible={!!contactInfo.email_1} label="">
          <Email email={contactInfo.email_1} />
        </Labeled>
        <Labeled visible={!!contactInfo.business_phone} label="Work">
          <Phone phone={contactInfo.business_phone} />
        </Labeled>
        <Labeled visible={!!contactInfo.home_phone} label="Home">
          <Phone phone={contactInfo.home_phone} />
        </Labeled>
        <Labeled visible={!!contactInfo.mobile_phone} label="Mobile">
          <Phone phone={contactInfo.mobile_phone} />
        </Labeled>
      </Stack>
    );
  }
  return null;
}
