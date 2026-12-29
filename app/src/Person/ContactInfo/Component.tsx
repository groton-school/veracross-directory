'use client';

import { Email } from '@/Format/Email';
import { Label } from '@/Format/Label';
import { Phone } from '@/Format/Phone';
import { Identifier } from '@/lib/Identifier';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { usePerson } from '../Context';
import { read } from './Actions';
import type Schema from './Schema';

export default function ContactInfo() {
  const { person } = usePerson();
  const [contactInfo, setContactInfo] = useState<Schema | null | undefined>(
    undefined
  );

  useEffect(() => {
    read(person).then(setContactInfo);
  }, [person]);

  if (contactInfo === undefined) {
    return <Spinner />;
  } else if (contactInfo) {
    const { email_1, email_2, business_phone, home_phone, mobile_phone } =
      contactInfo;
    return (
      <Stack direction="vertical" gap={2}>
        <Label visible={email_1} label={email_1?.label}>
          <Email email={email_1?.value} />
        </Label>
        <Label visible={email_2} label={email_2?.label}>
          <Email email={email_2?.value} />
        </Label>
        <Label visible={business_phone} label={business_phone?.label}>
          <Phone phone={business_phone?.value} />
        </Label>
        <Label visible={home_phone} label={home_phone?.label}>
          <Phone phone={home_phone?.value} />
        </Label>
        <Label visible={mobile_phone} label={mobile_phone?.label}>
          <Phone phone={mobile_phone?.value} />
        </Label>
      </Stack>
    );
  }
  return null;
}
