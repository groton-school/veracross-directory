import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import Alerts from './Component';

const binding = {
  label: 'Student Alerts',
  name: Veracross.Data.Academics.StudentAlerts.READ_SCOPE,
  read: (person_id) =>
    Veracross.Data.Academics.StudentAlerts.read({ person_id }),
  component: Alerts
} satisfies Binding<Veracross.Data.Academics.StudentAlerts.StudentAlert>;

export { binding as default };
