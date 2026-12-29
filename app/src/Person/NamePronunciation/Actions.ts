'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import { NamePronunciation } from './meta.server';

// TODO configurable name pronunciation reference type
// Issue URL: https://github.com/groton-school/veracross-directory/issues/25
const type = 3102;

export async function read(person: MinimalPerson) {
  try {
    const source = await current(NamePronunciation.name, person);
    if (source) {
      const [pronunciation] = descendingOrder(
        await Veracross.Data.PersonReferenceNumber.list({
          query: { person_id: person.id, type }
        })
      ).by('notes', (note) =>
        typeof note === 'string' ? new Date(note.replace('Created ', '')) : note
      );
      return apply(source, pronunciation);
    }
    return null;
  } catch (cause) {
    throw new Error(`Error reading ${NamePronunciation.label}`, { cause });
  }
}
