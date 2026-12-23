import { Profile } from '@/Format/Profile';
import { Suspense } from 'react';
import ContactInfo from '../ContactInfo/Loader';
import Household from '../Household/Loader';
import Alerts from './Alerts/Loader';
import Schema from './Schema';

type Props = { person: Schema };

export default function Student({ person }: Props) {
  return (
    <Profile id={person.id} person={person} alerts={Alerts({ id: person.id })}>
      <Suspense>
        <ContactInfo id={person.id} person={person} />
      </Suspense>
      <Suspense>
        <Household id={person.household_id} />
      </Suspense>
    </Profile>
  );
}
