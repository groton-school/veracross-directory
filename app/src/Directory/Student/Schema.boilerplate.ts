import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Student = BoundData<typeof binding>;

export { type Student as default };
