'use server';

import { Veracross } from '@delegated-token/veracross';

export async function read(person_id: number) {
  const { academic_alert = null, medical_alert = null } =
    (await Veracross.Data.Academics.StudentAlerts.read({ person_id })) ?? {};
  return { academic_alert, medical_alert };
}
