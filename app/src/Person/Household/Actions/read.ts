'use server';

import { current } from '@/auth/Perspective/View/Actions/current.server';
import { apply } from '@/auth/Perspective/View/Source/Actions/apply.server';
import { Subject } from '@/auth/Perspective/View/Subject/Schema.server';
import { Veracross } from '@delegated-token/veracross';
import binding from '../binding.server';

export default async function read(subject: Subject, id: number) {
  const view = await current(subject);
  if (view) {
    const source = view.sources[binding.name];
    if (source) {
      const { transform = (v) => v } = binding;
      return apply(
        source,
        transform(
          (await Veracross.Data.Households.read({
            id,
            header: { 'X-API-Value-Lists': 'include' }
          })) ?? null
        )
      );
    }
  }
  return null;
}
