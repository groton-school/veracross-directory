import 'server-only';

import { Subject } from '@/auth/Perspective/View/Subject.server';
import { JSONObject } from '@battis/typescript-tricks';
import Source from '../Schema';
import { Binding } from '../Schema/Binding.server';
import { WithSourceApplied } from '../Schema/WithSourceApplied.server';
import { apply } from './apply.server';
import { current } from './current.server';

type Applied<TransformedResponse extends JSONObject | JSONObject[]> =
  TransformedResponse extends JSONObject[]
    ? WithSourceApplied<Source, TransformedResponse[number]>[]
    : TransformedResponse extends JSONObject
      ? WithSourceApplied<Source, TransformedResponse>
      : never;

export async function boundRead<
  APIResponse extends JSONObject | JSONObject[],
  TransformedResponse extends JSONObject | JSONObject[] = APIResponse
>(
  binding: Binding<APIResponse, TransformedResponse>,
  subject: Subject
): Promise<Applied<TransformedResponse> | null> {
  try {
    if (binding.read) {
      const source = await current(binding.name, subject);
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
