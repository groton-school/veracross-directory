import { notFound } from 'next/navigation';
import Parent from './Parent/Component';
import ParentSchema from './Parent/Schema';
import Schema from './Schema';
import StaffFaculty from './StaffFaculty/Component';
import StaffFacultySchema from './StaffFaculty/Schema';
import Student from './Student/Component';
import StudentSchema from './Student/Schema';

type Props = { person: Schema };

export default function Person({ person }: Props) {
  let isStudent = false;
  let isParent = false;
  let isStaffFaculty = false;
  for (const {
    role_id: { description }
  } of person.roles) {
    isStudent = isStudent || description === 'Student';
    isParent = isParent || description === 'Parent';
    isStaffFaculty =
      isStaffFaculty || description == 'Staff' || description === 'Faculty';
  }
  if (isStudent) {
    return <Student person={person as StudentSchema} />;
  } else if (isStaffFaculty) {
    return <StaffFaculty person={person as StaffFacultySchema} />;
  } else if (isParent) {
    return <Parent person={person as ParentSchema} />;
  }
  notFound();
}
