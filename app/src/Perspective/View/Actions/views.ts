import { Collection } from '@battis/lazy-firestore';
import View from '../Schema';

export const views = new Collection<View>({ path: 'config' });
