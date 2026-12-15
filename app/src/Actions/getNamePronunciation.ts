'use server';

import { ArrayElement, descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';

export type NamePronunciation =
  ArrayElement<Veracross.Data.PersonReferenceNumber.ListPersonReferenceNumberCollection>;

// FIXME configurable name pronuncition reference type
const type = 3102;

export async function getNamePronunciation(person_id: number) {
  try {
    const [pronunciation] = descendingOrder(
      await Veracross.Data.PersonReferenceNumber.list({
        query: { person_id, type }
      })
    ).by('notes', (note) =>
      typeof note === 'string' ? new Date(note.replace('Created ', '')) : note
    );
    return pronunciation ?? null;
  } catch (error) {
    console.error(error);
    return null;
  }
}
