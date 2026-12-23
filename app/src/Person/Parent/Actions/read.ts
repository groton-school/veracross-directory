'use server';

import { formatNames } from '@/Person/Schema/FormattedNames';
import { Veracross } from '@delegated-token/veracross';
import Parent from '../Schema';

export async function read(id: number): Promise<Parent | undefined> {
  const person = await Veracross.Data.Parents.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  });

  return formatNames(person);
}
