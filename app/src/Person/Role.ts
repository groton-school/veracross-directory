import z from 'zod';

// TODO reimplement so that Roles are based on those available from Axiom
// Issue URL: https://github.com/groton-school/veracross-directory/issues/21
export const schema = z.enum(['Student', 'Parent', 'Faculty', 'Staff']);

type Role = z.infer<typeof schema>;

export function isRole(value: unknown): value is Role {
  return schema.safeParse(value).success;
}

export { type Role as default };

// FIXME is there a better way of getting the roles for search results?
export function roles(...roles: Role[]) {
  return roles.map((description) => ({
    id: 0,
    person_id: 0,
    role_id: { id: '', description, sort_key: 0 }
  }));
}
