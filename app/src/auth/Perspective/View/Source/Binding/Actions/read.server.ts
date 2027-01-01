import 'server-only';

import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import type { Subject } from '@/auth/Perspective/View/Subject/Schema.server';
import type Binding from '../Schema';
import type { BoundData } from '../Schema';

export async function read<B extends Binding<any, any>>(
  binding: B,
  subject: Subject,
  source?: Source | null
): Promise<BoundData<B> | null> {
  try {
    if (binding.read) {
      source = source || (await current(binding.name, subject));
      if (!source) return null;

      const { transform = (v) => v } = binding;
      return apply(
        source,
        transform((await binding.read(subject.id)) ?? null)
      ) as BoundData<B> | null;
    }
    return null;
  } catch (error) {
    throw new Error(`Error reading ${binding.label}`, {
      cause: { subject, error }
    });
  }
}
