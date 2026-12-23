import { NameFormats } from '@/Person/Schema';
import { Veracross } from '@delegated-token/veracross';

export default interface StaffFaculty
  extends Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded, NameFormats {}
