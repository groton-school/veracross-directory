'use server';

import { Veracross } from '@delegated-token/veracross';

export async function lookup(id: number) {
  const results = await Promise.allSettled([
    Veracross.Data.Students.read({ id }),
    Veracross.Data.StaffFaculty.read({ id }),
    Veracross.Data.Parents.read({ id })
  ]);
  return results.reduce((name: string | null, response) => {
    if (name) return name;

    if (response.status === 'fulfilled' && response.value?.last_name) {
      return response.value.last_name;
    }

    return null;
  }, null);
}
