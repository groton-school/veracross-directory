import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';

const binding = {
  label: 'Parent Personal Information',
  name: Veracross.Data.Parents.READ_SCOPE,
  read: (id) =>
    Veracross.Data.Parents.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    })
} satisfies Binding<Veracross.Data.Parents.ReadParentExpanded>;

export { binding as default };
