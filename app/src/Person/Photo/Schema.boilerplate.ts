import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Photo = BoundData<typeof binding>;

export { type Photo as default };
