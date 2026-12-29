import 'server-only';

import type Role from '@/Person/Role';
import type Composition from './View/Composition/Schema.server';

export default interface Perspective {
  viewers: Role[];
  subjects: Partial<Record<Role, Composition>>;
}
