import type { Veracross } from '@delegated-token/veracross';
import z from 'zod';
import type { FormattedNames } from './FormattedNames';
import { XProp } from './XProp';

const schema = z.object({
  [XProp.Roles]: z.array(
    z.object({
      role_id: z.object({
        description: z.string()
      })
    })
  ),
  id: z.number().int().positive()
});

export type VCPerson =
  | NonNullable<Veracross.Data.Students.ReadStudentExpanded>
  | NonNullable<Veracross.Data.Parents.ReadParentExpanded>
  | NonNullable<Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded>;

export type Person = {
  roles: Veracross.Data.PersonRoles.ListPersonRoleExpandedCollection;
} & VCPerson &
  FormattedNames;

export function isPerson(value: unknown): value is Person {
  return schema.safeParse(value).success;
}

export function hasRole<T extends Person>(...descriptions: string[]) {
  return (person: Person): person is T => {
    const result = schema.safeParse(person);
    if (!result.success) return false;

    return result.data[XProp.Roles].some((role) =>
      Object.values(role).some((value) =>
        descriptions.includes(value.description)
      )
    );
  };
}
