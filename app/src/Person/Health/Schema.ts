import { Veracross } from '@delegated-token/veracross';

type Health = Pick<
  Veracross.Data.Health.Patients.PatientExpanded,
  'id' | 'allergies_symptoms' | 'pronouns'
>;

export { type Health as default };
