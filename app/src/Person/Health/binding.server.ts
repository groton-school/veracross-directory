import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import Pronouns from './Component/Pronouns';

const binding = {
  label: 'Health Information',
  name: Veracross.Data.Health.Patients.READ_SCOPE,
  read: (id) =>
    Veracross.Data.Health.Patients.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    }),
  component: Pronouns
} satisfies Binding<Veracross.Data.Health.Patients.PatientExpanded>;

export { binding as default };
