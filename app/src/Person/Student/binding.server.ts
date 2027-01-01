import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';

const binding = {
  label: 'Student Personal Information',
  name: Veracross.Data.Students.READ_SCOPE,
  read: (id) =>
    Veracross.Data.Students.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    })
} satisfies Binding<Veracross.Data.Students.ReadStudentExpanded>;

export { binding as default };
