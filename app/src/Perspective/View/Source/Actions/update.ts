'use server';

import { views } from '@/db';
import { isEmpty } from '@/lib/Empty';
import type View from '@/Perspective/View/Schema';
import type { UpdateParameters } from '@battis/lazy-firestore/options';
import { FieldPath, type UpdateData } from '@google-cloud/firestore';
import type Source from '../Schema';

type Options = {
  viewId: string;
  sourceName: string;
  patch: UpdateData<Source>;
};

export async function update({ viewId: id, sourceName: name, patch }: Options) {
  const response = await views.update({
    id,
    args: Object.entries(patch).flatMap(([path, value]) => [
      new FieldPath('sources', name, ...path.split('.')),
      isEmpty(value) ? null : value
    ]) as UpdateParameters<View, View>
  });
  return response.data.sources[name];
}
