'server only';

import { boundSearch } from '@/auth/Perspective/View/Source/Actions/boundSearch.server';
import binding from '../binding.server';

export async function search(query: string) {
  return boundSearch(binding, query);
}
