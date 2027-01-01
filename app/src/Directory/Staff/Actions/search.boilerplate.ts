'use server';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/search.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import binding from '../binding.server';

export async function search(query: string, source?: Source | null) {
  return Binding.search(binding, query, source);
}
