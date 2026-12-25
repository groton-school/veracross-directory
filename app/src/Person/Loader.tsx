import { notFound } from 'next/navigation';
import { read } from './Actions/read';
import Context from './Context';
import Parent from './Parent/Component';
import { isParent, isStaffFaculty, isStudent } from './Schema';
import StaffFaculty from './StaffFaculty/Component';
import Student from './Student/Component';

export default async function Person({ id }: { id: number }) {
  const person = await read(id);
  if (person) {
    const component = isStudent(person) ? (
      <Student />
    ) : isStaffFaculty(person) ? (
      <StaffFaculty />
    ) : isParent(person) ? (
      <Parent />
    ) : null;
    if (component) {
      return <Context person={person}>{component}</Context>;
    }
    throw new Error('Person has no viewable roles', { cause: person });
  }
  notFound();
}
