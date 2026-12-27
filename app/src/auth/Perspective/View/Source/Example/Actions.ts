'use server';

import { map } from '../map.server';
import type Source from '../Schema';

export async function read({ name, exampleId }: Omit<Source, 'properties'>) {
  if (exampleId) {
    return await map[name]?.read(exampleId);
  }
  return undefined;
}
