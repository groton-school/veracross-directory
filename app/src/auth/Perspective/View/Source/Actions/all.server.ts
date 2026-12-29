import 'server-only';

import { JSONObject } from '@battis/typescript-tricks';

export type WithAllApplied<T extends JSONObject> = {
  [K in keyof T]: {
    value: T[K];
    label: string;
  };
};

export function all<T extends JSONObject>(obj: T) {
  return Object.fromEntries(
    Object.entries(obj).map(([label, value]) => [label, { value, label }])
  ) as WithAllApplied<T>;
}
