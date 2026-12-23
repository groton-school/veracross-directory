'use server';

import { Veracross } from '@delegated-token/veracross';
import ContactInfo from '../Schema';

export async function read(id: number): Promise<ContactInfo | null> {
  try {
    return (
      (await Veracross.Data.ContactInfo.read({
        id,
        header: { 'X-API-Value-Lists': 'include' }
      })) ?? null
    );
  } catch (error) {
    console.error(error);
    return null;
  }
}
