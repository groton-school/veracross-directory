import { schema as roleSchema } from '@/Person/Role';
import z from 'zod';
import { schema as sourceSchema } from '../Source/Schema';

const schema = z.object({
  id: z.string().nonempty().optional(),
  viewers: z.array(roleSchema),
  subjects: z.array(roleSchema),
  sources: z.record(z.string(), sourceSchema)
});

export type Composition = z.infer<typeof schema>;

export function isComposition(value: unknown): value is Composition {
  return schema.safeParse(value).success;
}

export { type Composition as default };
