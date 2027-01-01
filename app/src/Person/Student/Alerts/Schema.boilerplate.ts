import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type Alerts = BoundData<typeof binding>;

export { type Alerts as default };
