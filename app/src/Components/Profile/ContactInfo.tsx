import { getContactInfo } from '@/Actions/getContactInfo';
import type { Person } from '@/Actions/getPerson';
import { Debug } from '@/Components/Utility/Debug';
import { Labeled } from '@/Components/Utility/Labeled';
import { Suspense } from 'react';
import { Col, Stack } from 'react-bootstrap';
import { Email } from './Email';
import { Phone } from './Phone';

interface Props {
  person: Person;
}

export function ContactInfo(props: Props) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ person }: Props) {
  const contactInfo = await getContactInfo(person.id);
  if (contactInfo) {
    return (
      <Debug value={{ contactInfo }}>
        <Stack direction="vertical" gap={2}>
          <Labeled visible={!!contactInfo.email_1} label="">
            <Email person={person} email={contactInfo.email_1} />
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
      </Debug>
    );
  }
  return null;
}
