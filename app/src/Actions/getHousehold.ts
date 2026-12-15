'use server';

import { Veracross } from '@delegated-token/veracross';

export type Household = Veracross.Data.Households.ReadHouseholdExpanded;

export async function getHousehold(id: number) {
  try {
    return await Veracross.Data.Households.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    });
  } catch (error) {
    console.error(error);
    return null;
  }
}
