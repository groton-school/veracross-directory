import { Role } from '@/Person/Role';
import { Composition } from './View/Composition/Schema';

/**
 * A perspective is a collection of Viewer:Subject ACL lists
 */
export default interface Perspective {
  viewer: Role[];
  subjects: Partial<Record<Role, Composition>>;
}
