import { notFound } from 'next/navigation';
import Parent from './Parent/Component';
import Schema, { isParent, isStaffFaculty, isStudent } from './Schema';
import StaffFaculty from './StaffFaculty/Component';
import Student from './Student/Component';

type Props = { person: Schema };

export default function Person({ person }: Props) {
  console.log({ component: person });
  if (isStudent(person)) {
    return <Student person={person} />;
  } else if (isStaffFaculty(person)) {
    return <StaffFaculty person={person} />;
  } else if (isParent(person)) {
    return <Parent person={person} />;
  }
  notFound();
}
