'use server';

import { Role } from '@/Role';
import View from '../Model';
import { views } from './views';

export async function list(role: Role): Promise<View[]> {
  return (
    await views.list({
      query: (ref) => ref.where('viewers', 'array-contains', role)
    })
  ).map(({ data }) => View.from(data));
}
