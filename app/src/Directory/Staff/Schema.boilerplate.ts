import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Staff = BoundData<typeof binding>;

export { type Staff as default };
