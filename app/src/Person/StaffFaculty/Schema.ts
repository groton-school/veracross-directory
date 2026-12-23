import type { Veracross } from '@delegated-token/veracross';
import type { FormattedNames } from '../Schema/FormattedNames';

export default interface StaffFaculty
  extends
    Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded,
    FormattedNames {}
