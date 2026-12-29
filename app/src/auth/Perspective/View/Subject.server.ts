import 'server-only';

import { XProp } from '@/Person/Schema/XProp';
import type { Veracross } from '@delegated-token/veracross';

export type Subject = {
  id: number;
  [XProp.Roles]: Veracross.Data.PersonRoles.ListPersonRoleExpandedCollection;
};
