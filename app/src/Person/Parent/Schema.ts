import { Veracross } from '@delegated-token/veracross';
import { NameFormats } from '../Schema';

export default interface Parent
  extends Veracross.Data.Parents.ReadParentExpanded, NameFormats {}
