import { Profile } from '@/Format/Profile';
import ContactInfo from '@/Person/ContactInfo/Loader';
import { Suspense } from 'react';
import Household from '../Household/Loader';
import Schema from './Schema';

type Props = {
  person: Schema;
};

export default function StaffFaculty({ person }: Props) {
  return (
    <Profile id={person.id} person={person}>
      <Suspense>
        <ContactInfo id={person.id} person={person} />
      </Suspense>
      <Suspense>
        <Household id={person.household_id} />
      </Suspense>
    </Profile>
  );
}
