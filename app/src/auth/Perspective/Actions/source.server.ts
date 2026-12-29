import 'server-only';

import { cache } from 'react';
import { merge } from '../View/Source/Actions/merge.server';
import Source from '../View/Source/Schema';
import { current } from './current.server';

async function _source(name: string) {
  const perspective = await current();
  if (perspective?.subjects) {
    return (
      Object.values(perspective.subjects)
        .map((subject) => subject.sources[name])
        .reduce(
          (result: Source | undefined, source) => merge(source, result),
          undefined
        ) ?? null
    );
  }
  return null;
}

export const source = cache(_source);
