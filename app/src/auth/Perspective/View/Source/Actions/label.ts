'use server';

import { map } from '../map.server';

export async function label(name: string) {
  return map[name]?.label;
}
