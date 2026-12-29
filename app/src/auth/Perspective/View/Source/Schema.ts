import { JSONObject } from '@battis/typescript-tricks';
import type Property from './Property/Schema';

export default interface Source {
  name: string;
  label?: string | null;
  properties: Partial<Record<Property['name'], Property>>;
  exampleId?: number;
}

export type WithSourceApplied<S extends Source, T extends JSONObject> = {
  [K in keyof T]: K extends keyof S['properties']
    ? S['properties'][K] extends { visible: false }
      ? null
      : { value: T[K]; label: string } | null
    : null;
};
