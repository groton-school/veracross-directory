import { JSONObject } from '@battis/typescript-tricks';
import { Source } from './Source';

export type WithSourceApplied<S extends Source, T extends JSONObject> = {
  [K in keyof T]: K extends keyof S['properties']
    ? S['properties'][K] extends { visible: false }
      ? null
      : { value: T[K]; label: string } | null
    : null;
};
