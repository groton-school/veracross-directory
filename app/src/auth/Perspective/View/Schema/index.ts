import type Role from '@/Person/Role';
import type Source from '../Source/Schema';

/*
 * TODO implement relationship-based perspective modifiers
 Issue URL: https://github.com/groton-school/veracross-directory/issues/23
 *   e.g. Parent:Student+Child or Student:Student+Sibling
 */

/*
 * TODO implement structural perspective modifiers
 Issue URL: https://github.com/groton-school/veracross-directory/issues/22
 *   e.g. Faculty:Student+Advisor or Faculty:Parent+Dormhead
 */

/*
 * TODO implement profile code (or similar) modifiers
 *   Discuss exact structure with DE and MO
 */

export default interface View {
  id: string;
  viewer: Role;
  subject: Role;
  sources: Record<Source['name'], Source>;
}
