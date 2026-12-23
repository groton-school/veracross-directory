import type { Veracross } from '@delegated-token/veracross';
import type { FormattedNames } from '../Schema/FormattedNames';

export default interface Parent
  extends Veracross.Data.Parents.ReadParentExpanded, FormattedNames {}
