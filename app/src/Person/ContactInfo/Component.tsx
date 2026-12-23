import { Email } from '@/Format/Email';
import { Labeled } from '@/Format/Labeled';
import { Phone } from '@/Format/Phone';
import { Stack } from 'react-bootstrap';
import { Properties } from './Properties';
import Schema from './Schema';

type Props = Properties & { contactInfo: Schema };

export default function ContactInfo({ person, contactInfo }: Props) {
  return (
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
  );
}
