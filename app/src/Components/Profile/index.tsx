import { getPerson } from '@/Actions/getPerson';
import { Debug } from '@/Components/Utility/Debug';
import { Suspense } from 'react';
import { Stack } from 'react-bootstrap';
import { Alerts } from './Alerts';
import { ContactInfo } from './ContactInfo';
import { Household } from './Household';
import { NamePronunciation } from './NamePronunciation';
import { Photo } from './Photo';

type Props = { id: number };

export function Profile(props: Props) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ id }: Props) {
  const person = await getPerson(id);
  return (
    <Debug value={{ person }}>
      <Stack direction="vertical" gap={3}>
        <Stack direction="horizontal" gap={2}>
          <Photo person={person} size={3} />
          <h1>{person.formal_name}</h1>
          <NamePronunciation person={person} />
          <Alerts person={person} />
        </Stack>
        <ContactInfo person={person} />
        <Household person={person} />
      </Stack>
    </Debug>
  );
}
