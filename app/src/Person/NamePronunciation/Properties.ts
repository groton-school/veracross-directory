import { Scaleable } from '@/Format/Scaleable';
import Person from '@/Person/Schema';

export default interface Properties extends Scaleable {
  person: Person;
}
