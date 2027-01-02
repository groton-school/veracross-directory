'use server';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import { map } from '@/auth/Perspective/View/Source/map.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import Role, { roles } from '@/Person/Role';
import { XProp } from '@/Person/Schema/XProp';

export async function read(role: Role, source: Source, id?: number) {
  const binding = map[source.name];

  if (!binding?.read || !id) return null;

  return await Binding.read(
    binding,
    { id, [XProp.Roles]: roles(role) },
    source
  );
}
