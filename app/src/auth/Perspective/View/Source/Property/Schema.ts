import z from 'zod';

export const schema = z.object({
  name: z.string(),
  label: z.string().nullable().optional(),
  visible: z.boolean().optional()
});

/**
 * A Property determines the visibility of any particular property, including a
 * possible custom label
 */
type Property = z.infer<typeof schema>;

export { type Property as default };
