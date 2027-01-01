import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import { formatNames, FormattedNames } from '../Schema/FormattedNames';

const binding = {
  label: 'Parent Personal Information',
  name: Veracross.Data.Parents.READ_SCOPE,
  read: (id) =>
    Veracross.Data.Parents.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    }),
  transform: (data) => (!!data ? formatNames(data) : null)
} satisfies Binding<
  Veracross.Data.Parents.ReadParentExpanded,
  Veracross.Data.Parents.ReadParentExpanded & FormattedNames
>;

export { binding as default };
