import { Scaleable } from '@/Format/Scaleable';
import { FormattedNames } from '../Schema/FormattedNames';

export default interface Properties extends Scaleable {
  person: FormattedNames;
}
