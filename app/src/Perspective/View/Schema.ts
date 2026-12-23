import { Role } from '@/Role';
import Source from './Source/Schema';

export default interface View {
  viewers: Role[];
  subjects: Role[];
  sources: Record<string, Source>;
}
