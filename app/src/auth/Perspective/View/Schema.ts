import { schema as roleSchema } from '@/Person/Role';
import z from 'zod';
import { schema as sourceSchema } from './Source/Schema';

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

const schema = z.object({
  id: z.string().nonempty(),
  viewer: roleSchema,
  subject: roleSchema,
  sources: z.record(z.string(), sourceSchema)
});

/** A View is a Viewer:Subject ACL list */
type View = z.infer<typeof schema>;

export function isView(value: unknown): value is View {
  return schema.safeParse(value).success;
}

export { type View as default };
