import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Health = BoundData<typeof binding>;

export { type Health as default };
