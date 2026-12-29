'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { formatNames } from '@/Person/Schema/FormattedNames';
import { Veracross } from '@delegated-token/veracross';
import { StaffFaculty } from './meta.server';

export async function read(person: MinimalPerson) {
  try {
    const source = await current(StaffFaculty.name, person);
    if (source) {
      return await apply(
        source,
        formatNames(
          await Veracross.Data.StaffFaculty.read({
            id: person.id,
            header: { 'X-API-Value-Lists': 'include' }
          })
        )
      );
    }
    return null;
  } catch (cause) {
    throw new Error(`Error reading ${StaffFaculty.label}`, { cause });
  }
}
