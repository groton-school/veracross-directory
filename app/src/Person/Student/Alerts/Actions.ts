'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import { Veracross } from '@delegated-token/veracross';
import { Alerts } from './meta.server';

export async function read(person: MinimalPerson) {
  try {
    const source = await current(Alerts.name, person);
    if (source) {
      return apply(
        source,
        await Veracross.Data.Academics.StudentAlerts.read({
          person_id: person.id
        })
      );
    }
    return null;
  } catch (cause) {
    throw new Error(`Error reading ${Alerts.label}`, { cause });
  }
}
