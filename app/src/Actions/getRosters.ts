'use server';

import { currentYear } from '@/lib/Parameters/currentYear';
import { Veracross } from '@delegated-token/veracross';

export async function getRosters(person_id: number) {
  try {
    return await Veracross.Data.Athletics.Rosters.list({
      query: { person_id, ...currentYear() }
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}
