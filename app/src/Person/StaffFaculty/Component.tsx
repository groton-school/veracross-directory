import { Profile } from '@/Format/Profile';
import ContactInfo from '@/Person/ContactInfo/Loader';
import { Suspense } from 'react';
import { usePerson } from '../Context';
import Household from '../Household/Loader';
import Schema from './Schema';

export default function StaffFaculty() {
  const {
    person: { id, household_id }
  } = usePerson();
  return (
    <Profile id={id}>
      <Suspense>
        <ContactInfo id={id} />
      </Suspense>
      <Suspense>
        <Household id={household_id} />
      </Suspense>
    </Profile>
  );
}
