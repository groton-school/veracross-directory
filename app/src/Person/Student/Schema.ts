import { NameFormats } from '@/Person/Schema';
import { Veracross } from '@delegated-token/veracross';

export default interface Student
  extends Veracross.Data.Students.ReadStudentExpanded, NameFormats {}
