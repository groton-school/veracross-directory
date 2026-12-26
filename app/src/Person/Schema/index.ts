import Parent from '../Parent/Schema';
import StaffFaculty from '../StaffFaculty/Schema';
import Student from '../Student/Schema';
import Person, { hasRole } from './Person';

export const isStudent = hasRole<Person & Student>('Student');
export const isParent = hasRole<Person & Parent>('Parent');
export const isStaffFaculty = hasRole<Person & StaffFaculty>(
  'Staff',
  'Faculty'
);

export { type Person as default };
