import z from 'zod';
import { schema as propertySchema } from './Property/Schema';

export const schema = z.object({
  name: z.string().nonempty(),
  label: z.string().optional(),
  properties: z.record(z.string(), propertySchema),
  exampleId: z.number().int().nullable().optional()
});

/**
 * A Source is the ACL for aparticular Veracross API endpoint and its
 * properties
 */
type Source = z.infer<typeof schema>;

export { type Source as default };
