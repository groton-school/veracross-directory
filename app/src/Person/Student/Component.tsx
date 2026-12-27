'use client';

import { Profile } from '@/Format/Profile';
import ContactInfo from '@/Person/ContactInfo/Component';
import { usePerson } from '@/Person/Context';
import Household from '@/Person/Household/Component';
import Alerts from './Alerts/Component';

export default function Student() {
  const {
    person: { id, household_id }
  } = usePerson();
  return (
    <Profile id={id} alerts={<Alerts id={id} />}>
      <ContactInfo id={id} />
      <Household id={household_id} />
    </Profile>
  );
}
