import 'server-only';

import type Role from '@/Person/Role';
import type Source from '../Source/Schema';

export default interface Composition {
  ids: string[];
  viewers: Role[];
  subjects: Role[];
  sources: Record<Source['name'], Source>;
}
