import type Property from './Property/Schema';

export default interface Source {
  name: string;
  properties: Record<string, Property>;
  exampleId?: number;
}
