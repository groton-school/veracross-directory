import type View from '@/Perspective/View/Schema';
import { Collection } from '@battis/lazy-firestore';

export const views = new Collection<View>({ path: 'config' });
