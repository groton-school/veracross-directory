import z from 'zod';

// TODO reimplement so that Roles are based on those available from Axiom
const schema = z.enum(['Student', 'Parent', 'Faculty', 'Staff']);

export type Role = z.infer<typeof schema>;

export function isRole(value: unknown): value is Role {
  return schema.safeParse(value).success;
}
