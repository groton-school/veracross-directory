import { ArrayElement, JSONObject } from '@battis/typescript-tricks';

import 'server-only';

import * as Perspective from '@/auth/Perspective/Actions/source.server';
import { Binding } from '../Schema/Binding.server';
import { WithSourceApplied } from '../Schema/WithSourceApplied.server';
import { apply } from './apply.server';

export async function boundSearch<
  APIResponseElement extends JSONObject,
  TransformedResponseElement extends JSONObject
>(
  binding: Binding<APIResponseElement, TransformedResponseElement>,
  query: string
) {
  try {
    if (binding.search) {
      const source = await Perspective.source(binding.name);
      if (source) {
        const { transform = (v) => v } = binding;
        const results = await binding.search(query);
        if (results.length) {
          return results
            .map((elt) => apply(source, transform(elt)))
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
