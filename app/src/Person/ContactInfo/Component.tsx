'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { Email } from '@/Format/Email';
import { Label } from '@/Format/Label';
import { Phone } from '@/Format/Phone';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import read from './Actions/read.boilerplate';
import type Schema from './Schema.boilerplate';

type Props = { data?: Schema | null };

export default function ContactInfo({ data }: Props) {
  const [contactInfo, setContactInfo] = useState<Schema | null | undefined>(
    data
  );
  const { subject } = useSubject();

  useEffect(() => {
    if (data) return;
    read(subject).then(setContactInfo);
  }, [subject]);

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
