import z from 'zod';

const schema = z.union([
  z.null(),
  z.undefined(),
  z.enum(['N/A', '<None>', ''])
]);

type Empty = z.infer<typeof schema>;

export function isEmpty(value: unknown): value is Empty {
  return schema.safeParse(value).success;
}

export function isNonempty(value: unknown) {
  return !schema.safeParse(value).success;
}
