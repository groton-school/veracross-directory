'use server';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import { map } from '@/auth/Perspective/View/Source/map.server';
import Source from '@/auth/Perspective/View/Source/Schema';
import { XProp } from '@/Person/Schema/XProp';

export async function read(source: Source, id?: number) {
  const binding = map[source.name];
  if (!binding || !id) return null;
  return await Binding.read(binding, { id, [XProp.Roles]: [] }, source);
}
