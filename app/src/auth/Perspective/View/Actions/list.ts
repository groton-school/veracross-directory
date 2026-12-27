'use server';

import { views } from '@/db';
import type Role from '@/Person/Role';

export async function list(role: Role) {
  return (
    await views.list({
      query: (ref) => ref.where('viewer', '==', role)
    })
  ).map(({ data }) => data);
}
