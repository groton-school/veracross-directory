import z from 'zod';

const schema = z.object({ name: z.string(), id: z.number().int() });

type PersonRef = z.infer<typeof schema>;

export function isPersonRef(value: unknown): value is PersonRef {
  return schema.safeParse(value).success;
}
