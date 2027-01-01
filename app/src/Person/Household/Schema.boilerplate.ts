import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Household = BoundData<typeof binding>;

export { type Household as default };
