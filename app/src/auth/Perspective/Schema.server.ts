import 'server-only';

import type Role from '@/Person/Role';
import { XProp } from '@/Person/Schema/XProp';
import type { Veracross } from '@delegated-token/veracross';
import type Composition from './View/Composition/Schema.server';

export type MinimalPerson = {
  id: number;
  [XProp.Roles]: Veracross.Data.PersonRoles.ListPersonRoleExpandedCollection;
};

export default interface Perspective {
  viewers: Role[];
  subjects: Partial<Record<Role, Composition>>;
}
