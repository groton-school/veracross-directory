import 'server-only';

import { JSONObject } from '@battis/typescript-tricks';
import Source from '../Schema';
import { WithSourceApplied } from '../Schema/WithSourceApplied.server';

export function apply<S extends Source, T extends JSONObject>(
  source: S,
  obj?: T | T[] | null
): WithSourceApplied<S, T> | WithSourceApplied<S, T>[] | null {
  if (source && obj) {
    return Array.isArray(obj)
      ? (obj.map((elt) => apply(source, elt)) as WithSourceApplied<S, T>[])
      : (Object.fromEntries(
          Object.entries(obj).map(([name, value]) =>
            source.properties[name]?.visible
              ? [name, { value, label: source.properties[name]?.label || name }]
              : [name, null]
          )
        ) as WithSourceApplied<S, T>);
  }
  return null;
}
