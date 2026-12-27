import type Property from './Property/Schema';

export default interface Source {
  name: string;
  label?: string | null;
  properties: Record<Property['name'], Property>;
  exampleId?: number;
}
