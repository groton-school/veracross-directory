'use server';

import { formatNames } from '@/Person/Schema/FormattedNames';
import { Veracross } from '@delegated-token/veracross';
import StaffFaculty from '../Schema';

export async function read(id: number): Promise<StaffFaculty | undefined> {
  const person = await Veracross.Data.StaffFaculty.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  });

  return formatNames(person);
}
