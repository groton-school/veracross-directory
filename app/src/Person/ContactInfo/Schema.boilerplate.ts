import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type ContactInfo = BoundData<typeof binding>;

export { type ContactInfo as default };
