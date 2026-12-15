'use server';

import { Veracross } from '@delegated-token/veracross';

export type Person<
  Base = Veracross.Data.Students.ReadStudentExpanded &
    Veracross.Data.Parents.ReadParentExpanded &
    Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded
> = {
  [K in keyof Base]: Base extends Veracross.Data.Students.ReadStudentExpanded
    ? K extends keyof Veracross.Data.Students.ReadStudentExpanded
      ? Veracross.Data.Students.ReadStudentExpanded[K]
      : never
    : Base extends Veracross.Data.Parents.ReadParentExpanded
      ? K extends keyof Veracross.Data.Parents.ReadParentExpanded
        ? Veracross.Data.Parents.ReadParentExpanded[K]
        : never
      : Base extends Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded
        ? K extends keyof Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded
          ? Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded[K]
          : never
        : never;
} & {
  roles: Veracross.Data.PersonRoles.ListPersonRoleExpandedCollection;
  nick_name: string;
  informal_name: string;
  formal_name: string;
};

export async function getPerson(id: number): Promise<Person> {
  const roles = await Veracross.Data.PersonRoles.list({
    query: { person_id: id },
    header: { 'X-API-Value-Lists': 'include' }
  });
  let staffulty = 0;
  const person = (
    await Promise.all(
      roles
        .map((role) => role.role_id)
        .filter((role) => {
          if (['Staff', 'Faculty'].includes(role.description)) {
            return !staffulty++;
          }
          return ['Student', 'Parent'].includes(role.description);
        })
        .map((role) => {
          switch (role.description) {
            case 'Student':
              return Veracross.Data.Students.read({
                id,
                header: { 'X-API-Value-Lists': 'include' }
              });
            case 'Parent':
              return Veracross.Data.Parents.read({
                id,
                header: { 'X-API-Value-Lists': 'include' }
              });
            case 'Staff':
            case 'Faculty':
              return Veracross.Data.StaffFaculty.read({
                id,
                header: { 'X-API-Value-Lists': 'include' }
              });
          }
        })
    )
  ).reduce(
    (result, record) =>
      ({
        ...result,
        ...record
      }) as Person,
    { roles }
  ) as Person;

  person.nick_name = person.preferred_name || person.first_name;
  person.informal_name = [person.nick_name, person.last_name].join(' ');
  person.formal_name = [
    person.name_prefix.description.replace('<None>', ''),
    person.nick_name,
    person.last_name,
    person.name_suffix.description.replace('<None>', ''),
    person.graduation_year ? `‘${person.graduation_year % 100}` : null
  ]
    .join(' ')
    .replace(/ +/, ' ')
    .trim();

  return person;
}
