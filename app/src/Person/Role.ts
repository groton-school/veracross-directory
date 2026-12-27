import z from 'zod';

// TODO reimplement so that Roles are based on those available from Axiom
// Issue URL: https://github.com/groton-school/veracross-directory/issues/21
export const schema = z.enum(['Student', 'Parent', 'Faculty', 'Staff']);

type Role = z.infer<typeof schema>;

export function isRole(value: unknown): value is Role {
  return schema.safeParse(value).success;
}

export { type Role as default };
