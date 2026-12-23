'use server';

import { Veracross } from '@delegated-token/veracross';
import { read as readParent } from '../Parent/Actions/read';
import Parent from '../Parent/Schema';
import Person from '../Schema';
import { isPerson } from '../Schema/Person';
import { XProp } from '../Schema/XProp';
import { read as readStaffFaculty } from '../StaffFaculty/Actions/read';
import StaffFaculty from '../StaffFaculty/Schema';
import { read as readStudent } from '../Student/Actions/read';
import Student from '../Student/Schema';

export async function read(id: number): Promise<Person | undefined> {
  const roles = await Veracross.Data.PersonRoles.list({
    query: { person_id: id },
    header: { 'X-API-Value-Lists': 'include' }
  });
  const person: Student | Parent | StaffFaculty | {} = { [XProp.Roles]: roles };
  await Promise.allSettled(
    roles.map(async ({ role_id: { description } }) => {
      switch (description) {
        case 'Student':
          Object.assign(person, await readStudent(id));
          break;
        case 'Parent':
          Object.assign(person, await readParent(id));
          break;
        case 'Faculty':
        case 'Staff':
          Object.assign(person, await readStaffFaculty(id));
          break;
      }
    })
  );
  if (isPerson(person)) {
    return person;
  }
  return undefined;
}
