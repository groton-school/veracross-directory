import 'server-only';

import { JSONObject } from '@battis/typescript-tricks';
import Source, { WithSourceApplied } from '../Schema';

export async function apply<S extends Source, T extends JSONObject>(
  source: S,
  obj?: T | null
): Promise<WithSourceApplied<S, T> | null> {
  if (source && obj) {
    return Object.fromEntries(
      Object.entries(obj).map(([name, value]) =>
        source.properties[name]?.visible
          ? [name, { value, label: source.properties[name]?.label || name }]
          : [name, null]
      )
    ) as WithSourceApplied<S, T>;
  }
  return null;
}
