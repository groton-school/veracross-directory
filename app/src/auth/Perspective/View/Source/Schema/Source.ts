import type Property from '../Property/Schema';

export interface Source {
  name: string;
  label?: string | null;
  properties: Partial<Record<Property['name'], Property>>;
  exampleId?: number;
}
