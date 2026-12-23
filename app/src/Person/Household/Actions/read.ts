'use server';

import { Veracross } from '@delegated-token/veracross';
import Household from '../Schema';

export async function read(id: number): Promise<Household | null> {
  try {
    return (
      (await Veracross.Data.Households.read({
        id,
        header: { 'X-API-Value-Lists': 'include' }
      })) ?? null
    );
  } catch (error) {
    console.error(error);
    return null;
  }
}
