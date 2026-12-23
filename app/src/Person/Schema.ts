import { Veracross } from '@delegated-token/veracross';

type Schema<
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

export default Schema;
