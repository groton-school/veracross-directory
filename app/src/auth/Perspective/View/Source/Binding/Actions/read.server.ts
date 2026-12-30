import 'server-only';

import { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { current } from '@/auth/Perspective/View/Source/Actions/current.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import { WithSourceApplied } from '@/auth/Perspective/View/Source/Schema/WithSourceApplied.server';
import type { JSONObject } from '@battis/typescript-tricks';
import type Binding from '../Schema.server';

type Applied<TransformedResponse extends JSONObject | JSONObject[]> =
  TransformedResponse extends JSONObject[]
    ? WithSourceApplied<Source, TransformedResponse[number]>[]
    : TransformedResponse extends JSONObject
      ? WithSourceApplied<Source, TransformedResponse>
      : never;

export async function read<
  APIResponse extends JSONObject | JSONObject[],
  TransformedResponse extends JSONObject | JSONObject[] = APIResponse
>(
  binding: Binding<APIResponse, TransformedResponse>,
  subject: Subject,
  source?: Source | null
): Promise<Applied<TransformedResponse> | null> {
  try {
    if (binding.read) {
      source = source || (await current(binding.name, subject));
      if (!source) return null;

      const { transform = (v) => v } = binding;
      return apply(
        source,
        transform((await binding.read(subject.id)) ?? null)
      ) as Applied<TransformedResponse> | null;
    }
    return null;
  } catch (error) {
    throw new Error(`Error reading ${binding.label}`, {
      cause: { subject, error }
    });
  }
}
