import 'server-only';

import { Binding } from '@/auth/Perspective/View/Source/Schema/Binding.server';
import { Veracross } from '@delegated-token/veracross';
import { formatNames, FormattedNames } from '../Schema/FormattedNames';

const binding: Binding<
  Veracross.Data.Parents.ReadParentExpanded,
  Veracross.Data.Parents.ReadParentExpanded & FormattedNames
> = {
  label: 'Parent Personal Information',
  name: Veracross.Data.Parents.READ_SCOPE,
  read: (id) =>
    Veracross.Data.Parents.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    }),
  transform: (data) => (!!data ? formatNames(data) : null)
};

export { binding as default };
