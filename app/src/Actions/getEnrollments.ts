'use server';

import { currentYear } from '@/lib/Parameters/currentYear';
import { Veracross } from '@delegated-token/veracross';

export async function getEnrollments(person_id: number) {
  try {
    return await Veracross.Data.Academics.Enrollments.list({
      query: { person_id, ...currentYear() }
    });
  } catch (error) {
    console.error(error);
    return [];
  }
}
