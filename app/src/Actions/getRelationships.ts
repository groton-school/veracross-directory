'use server';

import { Veracross } from '@delegated-token/veracross';

export async function getRelationships(person_id: number) {
  try {
    return await Veracross.Data.Relationships.list({ query: { person_id } });
  } catch (error) {
    console.error(error);
    return [];
  }
}
