import 'server-only';

import { Subject } from '@/auth/Perspective/View/Subject.server';
import { JSONObject } from '@battis/typescript-tricks';
import Source from '../Schema';
import { Binding } from '../Schema/Binding.server';
import { WithSourceApplied } from '../Schema/WithSourceApplied.server';
import { apply } from './apply.server';
import { current } from './current.server';

type Applied<U extends JSONObject | JSONObject[]> = U extends JSONObject[]
  ? WithSourceApplied<Source, U[number]>[]
  : U extends JSONObject
    ? WithSourceApplied<Source, U>
    : never;

export async function boundRead<
  T extends JSONObject | JSONObject[],
  U extends JSONObject | JSONObject[] = T
>(meta: Binding<T, U>, subject: Subject): Promise<Applied<U> | null> {
  try {
    const source = await current(meta.name, subject);
    if (!source) return null;

    const { transform = (v) => v } = meta;
    return apply(
      source,
      transform((await meta.read(subject.id)) ?? null)
    ) as Applied<U> | null;
  } catch (cause) {
    throw new Error(`Error reading ${meta.label}`, { cause });
  }
}
