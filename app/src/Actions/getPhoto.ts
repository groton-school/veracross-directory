'use server';

import { descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';

export async function getPhoto(person_id: number) {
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
