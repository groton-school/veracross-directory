'use server';

import { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import binding from './binding.server';

export async function read(subject: Subject) {
  return Binding.read(binding, subject);
}
