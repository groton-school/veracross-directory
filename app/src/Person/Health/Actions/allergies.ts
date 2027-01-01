'use server';

import type { Subject } from '@/auth/Perspective/View/Subject/Schema.server';
import read from './read.boilerplate';

export async function allergies(subject: Subject) {
  return (await read(subject))?.allergies_symptoms ?? null;
}
