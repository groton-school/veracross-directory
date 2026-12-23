import type { Veracross } from '@delegated-token/veracross';
import type { FormattedNames } from '../Schema/FormattedNames';

export default interface Student
  extends Veracross.Data.Students.ReadStudentExpanded, FormattedNames {}
