'use server';

import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import type { Subject } from '@/auth/Perspective/View/Subject/Schema.server';
import binding from '../binding.server';

export default async function read(subject: Subject, source?: Source | null) {
  return Binding.read(binding, subject, source);
}
