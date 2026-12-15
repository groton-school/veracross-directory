'use server';

import { Veracross } from '@delegated-token/veracross';

export async function getContactInfo(id: number) {
  try {
    return Veracross.Data.ContactInfo.read({ id });
  } catch (error) {
    console.error(error);
    return null;
  }
}
