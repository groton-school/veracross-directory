import type { Veracross } from '@delegated-token/veracross';
import z from 'zod';
import { XProp } from './XProp';

// TODO improve blunt-force schema for Person
// Issue URL: https://github.com/groton-school/veracross-directory/issues/24
const schema = z.object({
  [XProp.NickName]: z.string().nullable().optional(),
  [XProp.InformalName]: z.string(),
  [XProp.FormalName]: z.string(),
  [XProp.Roles]: z.array(
    z.object({
      role_id: z.object({
        description: z.string()
      })
    })
  ),
  id: z.number().int(),
  household_id: z.number().int()
});

export type VCPerson =
  | NonNullable<Veracross.Data.Students.ReadStudentExpanded>
  | NonNullable<Veracross.Data.Parents.ReadParentExpanded>
  | NonNullable<Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded>;

type Person = z.infer<typeof schema>;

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

export { type Person as default };
