import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import { formatNames, FormattedNames } from '../Schema/FormattedNames';

const binding = {
  label: 'Faculty & Staff Personal Information',
  name: Veracross.Data.StaffFaculty.READ_SCOPE,
  read: (id) =>
    Veracross.Data.StaffFaculty.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    }),
  transform: (data) => (!!data ? formatNames(data) : null)
} satisfies Binding<
  Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded,
  Veracross.Data.StaffFaculty.ReadStaffFacultyExpanded & FormattedNames
>;

export { binding as default };
