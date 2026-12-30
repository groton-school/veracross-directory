import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema.server';
import { Veracross } from '@delegated-token/veracross';
import { formatNames, FormattedNames } from '../Schema/FormattedNames';

const binding: Binding<
  Veracross.Data.Students.ReadStudentExpanded,
  Veracross.Data.Students.ReadStudentExpanded & FormattedNames
> = {
  label: 'Student Personal Information',
  name: Veracross.Data.Students.READ_SCOPE,
  read: (id) =>
    Veracross.Data.Students.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    }),
  transform: (data) => (!!data ? formatNames(data) : null)
};

export { binding as default };
