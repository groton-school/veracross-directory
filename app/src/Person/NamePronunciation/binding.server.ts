import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import NamePronunciation from './Component';

const binding = {
  label: 'Name Pronunciation',
  name: Veracross.Data.PersonReferenceNumber.LIST_SCOPE + '#3102',
  read: (person_id) =>
    Veracross.Data.PersonReferenceNumber.list({
      query: { person_id, type: 3102 }
    }),
  transform: (data) => {
    const [first] = descendingOrder(data || []).by('notes', (note) =>
      typeof note === 'string' ? new Date(note.replace('Created ', '')) : note
    );
    return first ?? null;
  },
  component: NamePronunciation
} satisfies Binding<Veracross.Data.PersonReferenceNumber.ListPersonReferenceNumberCollection>;

export { binding as default };
