'use server';

import { boundRead } from '@/auth/Perspective/View/Source/Actions/boundRead.server';
import { Subject } from '@/auth/Perspective/View/Subject.server';
import binding from './binding.server';

export async function read(subject: Subject) {
  return boundRead(binding, subject);
}
