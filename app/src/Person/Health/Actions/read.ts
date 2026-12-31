'use server';

import { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import { cache } from 'react';
import binding from '../binding.server';

export async function _read(subject: Subject) {
  return Binding.read(binding, subject);
}

export const read = cache(_read);
