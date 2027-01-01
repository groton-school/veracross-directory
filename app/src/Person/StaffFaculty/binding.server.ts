import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';

const binding = {
  label: 'Faculty & Staff Personal Information',
  name: Veracross.Data.StaffFaculty.READ_SCOPE,
  read: (id) =>
    Veracross.Data.StaffFaculty.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    })
} satisfies Binding<Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded>;

export { binding as default };
