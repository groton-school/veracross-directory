'use server';

import { Veracross } from '@delegated-token/veracross';
import Health from '../Schema';

export async function read(id: number): Promise<Health | undefined> {
  'use cache';
  const response = await Veracross.Data.Health.Patients.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  });
  if (response) {
    const { id, allergies_symptoms, pronouns } = response;
    return { id, allergies_symptoms, pronouns };
  }
  return undefined;
}
