import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Faculty = BoundData<typeof binding>;

export { type Faculty as default };
