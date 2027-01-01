import 'server-only';

import * as Perspective from '@/auth/Perspective/Actions/source.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import Source from '@/auth/Perspective/View/Source/Schema';
import Binding, { BoundData } from '../Schema';

export async function search<B extends Binding<any, any>>(
  binding: B,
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
          return (
            results
              // TODO improve typing
              // Issue URL: https://github.com/groton-school/veracross-directory/issues/26
              .map((elt: any) => source && apply(source, transform(elt)))
              .filter((elt: any) => !!elt) as BoundData<B>[]
          );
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
