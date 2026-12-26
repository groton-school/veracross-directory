'use server';

import { views } from '@/db';
import type { Role } from '@/Person/Role';
import Composition from './Composition/Model';

export async function list(role: Role): Promise<Composition[]> {
  return (
    await views.list({
      query: (ref) => ref.where('viewer', '==', role)
    })
  ).map(({ data }) => Composition.from(data));
}
