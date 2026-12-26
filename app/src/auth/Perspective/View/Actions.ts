'use server';

import { views } from '@/db';
import type { Role } from '@/Person/Role';
import Composition from './Composition/Model.server';
import View from './Schema';

export async function list(role: Role, schema: true): Promise<View[]>;
export async function list(role: Role, schema?: false): Promise<Composition[]>;
export async function list(role: Role, schema = false) {
  return (
    await views.list({
      query: (ref) => ref.where('viewer', '==', role)
    })
  ).map(({ data }) =>
    schema ? Composition.from(data).toView() : Composition.from(data)
  );
}
