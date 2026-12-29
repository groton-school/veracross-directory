'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import { Photo } from './meta.server';

export async function read(person: MinimalPerson) {
  try {
    const source = await current(Photo.name, person);
    if (source) {
      const [photo] = descendingOrder(
        await Veracross.Data.PersonPhotos.list({
          query: { person_id: person.id }
        })
      ).by('last_modified_date');
      return apply(source, photo);
    }
    return null;
  } catch (cause) {
    throw new Error(`Error reading ${Photo.label}`, { cause });
  }
}
