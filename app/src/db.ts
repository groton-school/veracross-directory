import type View from '@/auth/Perspective/View/Schema';
import { Collection } from '@battis/lazy-firestore';
import { JSONObject } from '@battis/typescript-tricks';

export const views = new Collection<View>({ path: 'config' });
