import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from './binding.server';

type NamePronunciation = BoundData<typeof binding>;

export { type NamePronunciation as default };
