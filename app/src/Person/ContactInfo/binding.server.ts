import 'server-only';

import { Binding } from '@/auth/Perspective/View/Source/Schema/Binding.server';
import { Veracross } from '@delegated-token/veracross';

const binding: Binding<Veracross.Data.ContactInfo.ReadContactInfoExpanded> = {
  label: 'Individual Contact Information',
  name: Veracross.Data.ContactInfo.READ_SCOPE,
  read: (id) =>
    Veracross.Data.ContactInfo.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    })
};

export { binding as default };
