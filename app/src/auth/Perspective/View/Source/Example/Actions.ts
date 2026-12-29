'use server';

import { map } from '../map.server';
import type Source from '../Schema';

export async function read({ name, exampleId }: Omit<Source, 'properties'>) {
  if (exampleId) {
    // FIXME need to pass a "can see everything" permissions set with this
    return await map[name]?.read(exampleId);
  }
  return undefined;
}
