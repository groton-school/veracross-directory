'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { read as readPerson } from '@/Person/Actions';
import { Veracross } from '@delegated-token/veracross';
import { Household } from './meta.server';

export async function read(person: MinimalPerson) {
  try {
    const source = await current(Household.name, person);
    if (source) {
      const complete = await readPerson(person.id);
      if (complete?.household_id) {
        return await apply(
          source,
          (await Veracross.Data.Households.read({
            id: complete.household_id.value,
            header: { 'X-API-Value-Lists': 'include' }
          })) ?? null
        );
      }
    }
    return null;
  } catch (cause) {
    throw new Error(`Error retrieving ${Household.label}`, { cause });
  }
}
