'use client';

import { Profile } from '@/Format/Profile';
import ContactInfo from '@/Person/ContactInfo/Component';
import { usePerson } from '@/Person/Context';
import Household from '@/Person/Household/Component';

export default function StaffFaculty() {
  const {
    person: { id, household_id }
  } = usePerson();
  return (
    <Profile id={id}>
      <ContactInfo id={id} />
      <Household id={household_id} />
    </Profile>
  );
}
