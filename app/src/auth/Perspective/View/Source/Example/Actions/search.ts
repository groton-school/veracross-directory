'use server';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/search.server';
import { map } from '@/auth/Perspective/View/Source/map.server';
import type Source from '@/auth/Perspective/View/Source/Schema';

export async function search(source: Source, query?: string) {
  const binding = map[source.name];
  if (!binding?.search || !query) return [];
  const results = await Binding.search(binding, query, source);
  return JSON.parse(JSON.stringify(results));
}
