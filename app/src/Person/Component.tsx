import { Suspense } from 'react';
import { Stack } from 'react-bootstrap';
import Alerts from './Alerts/Loader';
import ContactInfo from './ContactInfo/Loader';
import Household from './Household/Loader';
import NamePronunciation from './NamePronunciation/Loader';
import Photo from './Photo/Loader';
import Schema from './Schema';

type Props = { person: Schema };

export default function Person({ person }: Props) {
  return (
    <Stack direction="vertical" gap={3}>
      <Stack direction="horizontal" gap={2}>
        <Photo id={person.id} person={person} size={3} />
        <h1>{person.formal_name}</h1>
        <Suspense>
          <NamePronunciation id={person.id} person={person} />
        </Suspense>
        <Suspense>
          <Alerts id={person.id} />
        </Suspense>
      </Stack>
      <Suspense>
        <ContactInfo id={person.id} person={person} />
      </Suspense>
      <Suspense>
        <Household id={person.household_id} />
      </Suspense>
    </Stack>
  );
}
