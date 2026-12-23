'use server';

import { descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import Photo from '../Schema';

export async function read(person_id: number): Promise<Photo | null> {
  try {
    const [photo] = descendingOrder(
      await Veracross.Data.PersonPhotos.list({ query: { person_id } })
    ).by('last_modified_date');
    return photo ?? null;
  } catch (error) {
    console.error(error);
    return null;
  }
}
