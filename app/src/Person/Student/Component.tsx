import { Profile } from '@/Format/Profile';
import { Suspense } from 'react';
import ContactInfo from '../ContactInfo/Loader';
import { usePerson } from '../Context';
import Household from '../Household/Loader';
import Alerts from './Alerts/Loader';

export default function Student() {
  const {
    person: { id, household_id }
  } = usePerson();
  return (
    <Profile id={id} alerts={Alerts({ id })}>
      <Suspense>
        <ContactInfo id={id} />
      </Suspense>
      <Suspense>
        <Household id={household_id} />
      </Suspense>
    </Profile>
  );
}
