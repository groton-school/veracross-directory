import 'server-only';

import * as Source from '@/auth/Perspective/View/Source/Actions/merge.server';
import type Role from '@/Person/Role';
import type Composition from '../Schema.server';

/** a overwrites b, visibility is additive */
export function merge(a: Composition, b?: Composition) {
  if (b) {
    const { ids, viewers, subjects, sources } = b;
    _merge(a.ids, ids);
    _merge(a.viewers, viewers);
    _merge(a.subjects, subjects);
    Object.entries(sources).forEach(([r, source]) => {
      const role = r as Role;
      a.sources[role] = Source.merge(source, a.sources[role]);
    });
  }
  return a;
}

function _merge<T>(target: T[], source: T[]) {
  source.forEach((elt) => {
    if (!target.includes(elt)) {
      target.push(elt);
    }
  });
}
