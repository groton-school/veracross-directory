import { Veracross } from '@delegated-token/veracross';

type Alerts = Omit<
  Veracross.Data.Academics.StudentAlerts.StudentAlert,
  'general_alert' | 'family_alert'
>;

export { type Alerts as default };
