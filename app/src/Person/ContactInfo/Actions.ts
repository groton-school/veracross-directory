'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { Veracross } from '@delegated-token/veracross';
import { ContactInfo } from './meta.server';

export async function read(person: MinimalPerson) {
  try {
    const source = await current(ContactInfo.name, person);
    if (source) {
      return await apply(
        source,
        await Veracross.Data.ContactInfo.read({
          id: person.id,
          header: { 'X-API-Value-Lists': 'include' }
        })
      );
    }
    return null;
  } catch (cause) {
    throw new Error(`Error reading ${ContactInfo.label}`, { cause });
  }
}
