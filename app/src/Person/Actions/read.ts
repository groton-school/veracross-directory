'use server';

import { Veracross } from '@delegated-token/veracross';
import { read as readParent } from '../Parent/Actions/read';
import Parent from '../Parent/Schema';
import Person from '../Schema';
import { read as readStaffFaculty } from '../StaffFaculty/Actions/read';
import StaffFaculty from '../StaffFaculty/Schema';
import { read as readStudent } from '../Student/Actions/read';
import Student from '../Student/Schema';

export async function read(id: number): Promise<Person | undefined> {
  const roles = await Veracross.Data.PersonRoles.list({
    query: { person_id: id },
    header: { 'X-API-Value-Lists': 'include' }
  });
  const facets: (Student | Parent | StaffFaculty | undefined)[] = [];
  await Promise.allSettled(
    roles.map(async ({ role_id: { description } }) => {
      switch (description) {
        case 'Student':
          facets.push(await readStudent(id));
          break;
        case 'Parent':
          facets.push(await readParent(id));
          break;
        case 'Faculty':
        case 'Staff':
          facets.push(await readStaffFaculty(id));
          break;
      }
    })
  );
  const person = facets
    .filter((facet) => !!facet)
    .reduce((person, facet) => ({ ...person, ...facet }), { roles } as Person);
  if (person?.id) {
    return person as Person;
  }
  return undefined;
}
