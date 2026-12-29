import 'server-only';

import * as Property from '../Property/Actions.server';
import type Source from '../Schema';

/** a overwrites b, visibility is additive */
export function merge(a: Source, b?: Source) {
  if (b) {
    const { name, properties } = b;
    if (a.name !== name) {
      throw new Error('Source mismatch', {
        cause: { expected: a.name, actual: name }
      });
    }
    Object.entries(properties).forEach(([name, property]) => {
      a.properties[name] = property
        ? Property.merge(property, a.properties[name])
        : a.properties[name];
    });
  }
  return a;
}
