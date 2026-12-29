import type { BoundSearchResult } from '@/auth/Perspective/View/Source/Schema/Binding.server';
import type { search } from './Actions/search';

type DirectoryEntry = BoundSearchResult<typeof search>;

export { type DirectoryEntry as default };
