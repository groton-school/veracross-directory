import type { BoundSearchResult } from '@/auth/Perspective/View/Source/Binding/Schema.server';
import type { search } from './Actions/search';

type DirectoryEntry = BoundSearchResult<typeof search>;

export { type DirectoryEntry as default };
