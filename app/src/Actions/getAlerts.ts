'use server';

import { Veracross } from '@delegated-token/veracross';

export async function getAlerts(person_id: number) {
  const [alerts, patient] = await Promise.allSettled([
    Veracross.Data.Academics.StudentAlerts.read({ person_id }),
    Veracross.Data.Health.Patients.read({
      id: person_id
    })
  ]);
  return {
    alerts: alerts.status === 'fulfilled' ? alerts.value : null,
    health:
      patient.status === 'fulfilled'
        ? (patient.value?.allergies_symptoms ?? null)
        : null
  };
}
