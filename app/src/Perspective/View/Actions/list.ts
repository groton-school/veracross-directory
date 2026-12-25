'use server';

import { views } from '@/db';
import type { Role } from '@/Role';
import View from '../Model';

export async function list(role: Role): Promise<View[]> {
  return (
    await views.list({
      query: (ref) => ref.where('viewers', 'array-contains', role)
    })
  ).map(({ data }) => View.from(data));
}
