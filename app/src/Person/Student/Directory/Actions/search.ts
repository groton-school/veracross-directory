'server only';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/search.server';
import binding from '../binding.server';

export async function search(query: string) {
  return Binding.search(binding, query);
}
