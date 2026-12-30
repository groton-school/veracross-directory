import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema.server';
import { Veracross } from '@delegated-token/veracross';
import ContactInfo from './Component';

const binding: Binding<Veracross.Data.ContactInfo.ReadContactInfoExpanded> = {
  label: 'Individual Contact Information',
  name: Veracross.Data.ContactInfo.READ_SCOPE,
  read: (id) =>
    Veracross.Data.ContactInfo.read({
      id,
      header: { 'X-API-Value-Lists': 'include' }
    }),
  component: ContactInfo
};

export { binding as default };
