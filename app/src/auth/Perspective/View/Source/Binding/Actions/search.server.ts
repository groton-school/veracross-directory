import 'server-only';

import * as Perspective from '@/auth/Perspective/Actions/source.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import Source from '@/auth/Perspective/View/Source/Schema';
import { WithSourceApplied } from '@/auth/Perspective/View/Source/Schema/WithSourceApplied.server';
import { JSONObject } from '@battis/typescript-tricks';
import Binding from '../Schema.server';

export async function search<
  APIResponseElement extends JSONObject,
  TransformedResponseElement extends JSONObject
>(
  binding: Binding<APIResponseElement, TransformedResponseElement>,
  query: string,
  source?: Source | null
) {
  try {
    if (binding.search) {
      source = source || (await Perspective.source(binding.name));
      if (source) {
        const { transform = (v) => v } = binding;
        const results = await binding.search(query);
        if (results.length) {
          return results
            .map((elt) => source && apply(source, transform(elt)))
            .filter((elt) => !!elt) as WithSourceApplied<
            typeof source,
            TransformedResponseElement
          >[];
        }
      }
    }
    return [];
  } catch (error) {
    throw new Error(`Error searching ${binding.label}`, {
      cause: { query, error }
    });
  }
}
