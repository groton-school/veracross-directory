import z from 'zod';

const schema = z.object({
  id: z.number().int(),
  description: z.string(),
  category: z.number().int().optional(),
  sort_key: z.number().int(),
  obsolete: z.union([z.boolean(), z.literal(1), z.literal(0)]).optional()
});

type Expanded = z.infer<typeof schema>;

export function isExpanded(value: unknown): value is Expanded {
  return schema.safeParse(value).success;
}
