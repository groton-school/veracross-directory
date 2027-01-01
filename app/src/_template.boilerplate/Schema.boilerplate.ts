import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Boilerplate = BoundData<typeof binding>;

export { type Boilerplate as default };
