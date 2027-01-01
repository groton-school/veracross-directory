import Entry from '@/Directory/Schema/Entry';
import Person from '@/Person/Schema';
import Name from '../Schema';
import { create, Options } from './create';

export default function infer(
  entry: Entry,
  options: Options = {}
): Name | null {
  let first_name: string | null = null;
  let last_name: string | null = null;

  if (
    'first_name' in entry &&
    entry.first_name?.value &&
    'last_name' in entry &&
    entry.last_name?.value
  ) {
    first_name = entry.first_name.value;
    last_name = entry.last_name.value;
  } else if (
    'full_name' in entry &&
    entry.full_name?.value &&
    'entry_sort_name' in entry &&
    entry.entry_sort_name?.value
  ) {
    const caclulated = extractName(
      entry.full_name.value,
      entry.entry_sort_name.value
    );
    first_name = caclulated?.first_name ?? null;
    last_name = caclulated?.last_name ?? null;
  }

  if (!first_name && !last_name) return null;

  return create(
    {
      first_name: { value: first_name },
      last_name: { value: last_name }
    } as Person,
    options
  );
}

/** {@see https://gemini.google.com/share/d/1F6rwMeNN0oOGO6U8ttU5fh5GwJSpD7om?usp=sharing} */
function extractName(firstLast: string, lastFirst: string) {
  const wordsA = firstLast.trim().split(/\s+/);
  const wordsB = lastFirst.trim().split(/\s+/);

  if (wordsA.length !== wordsB.length || wordsA.length < 2) {
    return null;
  }

  for (let k = 1; k < wordsA.length; k++) {
    const rotated = [...wordsA.slice(k), ...wordsA.slice(0, k)];
    if (rotated.every((word, i) => word === wordsB[i])) {
      return {
        first_name: wordsA.slice(0, k).join(' '),
        last_name: wordsA.slice(k).join(' ')
      };
    }
  }

  return null;
}
