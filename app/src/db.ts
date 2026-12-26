import type View from '@/auth/Perspective/View/Schema';
import { Collection } from '@battis/lazy-firestore';

export const views = new Collection<View>({ path: 'config' });
