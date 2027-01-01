import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Entry = BoundData<typeof binding>;

export { type Entry as default };
