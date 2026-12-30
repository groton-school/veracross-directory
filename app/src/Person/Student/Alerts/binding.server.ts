import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema.server';
import { Veracross } from '@delegated-token/veracross';
import Alerts from './Component';

const binding: Binding<Veracross.Data.Academics.StudentAlerts.StudentAlert> = {
  label: 'Student Alerts',
  name: Veracross.Data.Academics.StudentAlerts.READ_SCOPE,
  read: (person_id) =>
    Veracross.Data.Academics.StudentAlerts.read({ person_id }),
  component: Alerts
};

export { binding as default };
