'use server';

import { isNonempty } from '@/lib/isEmpty';
import { Veracross } from '@delegated-token/veracross';
import Parent from '../Schema';

export async function read(id: number): Promise<Parent | undefined> {
  const person = (await Veracross.Data.Parents.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  })) as Parent;

  if (person) {
    person.nick_name = person.preferred_name || person.first_name;
    person.formal_name = [
      person.name_prefix.description,
      person.first_name,
      person.preferred_name ? `“${person.preferred_name}”` : null,
      person.last_name,
      person.name_suffix.description
    ]
      .filter(isNonempty)
      .join(' ');
    person.informal_name = [person.nick_name, person.last_name]
      .filter(isNonempty)
      .join(' ');
  }

  return person;
}
