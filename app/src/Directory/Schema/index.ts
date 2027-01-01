import type { BoundData } from '@/auth/Perspective/View/Source/Binding/Schema';
import type binding from '../Staff/binding.server';

type StaffFaculty = BoundData<typeof binding>;

export { type StaffFaculty as default };
