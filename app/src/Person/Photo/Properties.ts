import { Scaleable } from '@/Format/Scaleable';
import { NameFormats } from '@/Person/Schema';

export default interface Properties extends Scaleable {
  person: NameFormats;
}
