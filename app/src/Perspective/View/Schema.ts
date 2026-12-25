import type { Role } from '@/Role';
import type Source from './Source/Schema';

export default interface View {
  id: string;
  viewers: Role[];
  subjects: Role[];
  sources: Record<string, Source>;
}
