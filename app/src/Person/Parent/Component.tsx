import { Profile } from '@/Format/Profile';
import { usePerson } from '@/Person/Context';
import { Suspense } from 'react';
import ContactInfo from '../ContactInfo/Loader';
import Household from '../Household/Loader';

export default function Parent() {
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
