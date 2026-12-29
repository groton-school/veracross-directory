import 'server-only';

import { Binding } from '@/auth/Perspective/View/Source/Schema/Binding.server';
import { Veracross } from '@delegated-token/veracross';

const binding: Binding<Veracross.Data.Academics.StudentAlerts.StudentAlert> = {
  label: 'Student Alerts',
  name: Veracross.Data.Academics.StudentAlerts.READ_SCOPE,
  read: (person_id) =>
    Veracross.Data.Academics.StudentAlerts.read({ person_id })
};

export { binding as default };
