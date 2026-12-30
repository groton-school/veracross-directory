import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema.server';
import { ArrayElement, descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import NamePronunciation from './Component';

const binding: Binding<
  Veracross.Data.PersonReferenceNumber.ListPersonReferenceNumberCollection,
  NonNullable<
    ArrayElement<Veracross.Data.PersonReferenceNumber.ListPersonReferenceNumberCollection>
  >
> = {
  label: 'Name Pronunciation',
  name: Veracross.Data.PersonReferenceNumber.LIST_SCOPE + '#3102',
  read: (person_id) =>
    Veracross.Data.PersonReferenceNumber.list({ query: { person_id } }),
  transform: (data) => {
    const [first] = descendingOrder(data || []).by('notes', (note) =>
      typeof note === 'string' ? new Date(note.replace('Created ', '')) : note
    );
    return first ?? null;
  },
  component: NamePronunciation
};

export { binding as default };
