import z from 'zod';

const schema = z.object({ name: z.string(), id: z.number().int() });

type PersonId = z.infer<typeof schema>;

export function isPersonId(value: unknown): value is PersonId {
  return schema.safeParse(value).success;
}
