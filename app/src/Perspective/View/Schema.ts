import type { Role } from '@/Role';
import type Source from './Source/Schema';

export default interface View {
  id: string;
  viewer: Role;
  subject: Role;
  sources: Record<string, Source>;
}
