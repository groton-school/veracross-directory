import 'server-only';

import type Property from './Schema';

/** a overwrites b, visibility is additive */
export function merge(a: Property, b?: Property) {
  if (b) {
    const { name, label, visible } = b;
    if (a.name !== name) {
      throw new Error('Property mismatch', {
        cause: { expected: a.name, actual: name }
      });
    }
    a.label = a.label || label || undefined;
    a.visible = a.visible || visible || false;
  }
  return a;
}
