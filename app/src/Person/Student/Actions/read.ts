'use server';

import { isNonempty } from '@/lib/isEmpty';
import { Veracross } from '@delegated-token/veracross';
import Student from '../Schema';

export async function read(id: number): Promise<Student | undefined> {
  const person = (await Veracross.Data.Students.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  })) as Student;

  if (person) {
    person.nick_name = person.preferred_name || person.first_name;
    person.formal_name = [
      person.name_prefix.description,
      person.first_name,
      person.preferred_name ? `“${person.preferred_name}”` : null,
      person.last_name,
      person.name_suffix.description,
      person.graduation_year ? `‘${person.graduation_year % 100}` : null
    ]
      .filter(isNonempty)
      .join(' ');
    person.informal_name = [person.nick_name, person.last_name]
      .filter(isNonempty)
      .join(' ');
  }

  return person;
}
