'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { formatNames } from '@/Person/Schema/FormattedNames';
import { Veracross } from '@delegated-token/veracross';
import { Student } from './meta.server';

export async function read(person: MinimalPerson) {
  try {
    const source = await current(Student.name, person);
    if (source) {
      return apply(
        source,
        formatNames(
          await Veracross.Data.Students.read({
            id: person.id,
            header: { 'X-API-Value-Lists': 'include' }
          })
        )
      );
    }
    return null;
  } catch (cause) {
    throw new Error(`Error reading ${Student.label}`, { cause });
  }
}
