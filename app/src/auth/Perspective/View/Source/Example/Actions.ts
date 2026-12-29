'use server';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { map } from '../map.server';
import type Source from '../Schema';

export async function read({ name, exampleId }: Omit<Source, 'properties'>) {
  if (exampleId) {
    // FIXME need to pass a "can see everything" permissions set with this
    return await map[name]?.read({ id: exampleId } as MinimalPerson);
  }
  return undefined;
}
