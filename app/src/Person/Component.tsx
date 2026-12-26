'use client';

import View from '@/auth/Perspective/View/Composition/Context';
import { Identifier } from '@/lib/Identifier';
import { notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Spinner } from 'react-bootstrap';
import { read } from './Actions';
import Context from './Context';
import Parent from './Parent/Component';
import Schema, { isParent, isStaffFaculty, isStudent } from './Schema';
import StaffFaculty from './StaffFaculty/Component';
import Student from './Student/Component';

export default function Person({ id }: Identifier) {
  const [person, setPerson] = useState<Schema | null | undefined>(undefined);

  useEffect(() => {
    read(id).then(setPerson);
  }, [id]);

  if (person === undefined) {
    return <Spinner />;
  } else if (person) {
    const component = isStudent(person) ? (
      <Student />
    ) : isStaffFaculty(person) ? (
      <StaffFaculty />
    ) : isParent(person) ? (
      <Parent />
    ) : null;
    if (component) {
      return (
        <Context person={person}>
          <View>{component}</View>
        </Context>
      );
    }
    throw new Error('Person has no viewable roles', { cause: person });
  }
  notFound();
}
