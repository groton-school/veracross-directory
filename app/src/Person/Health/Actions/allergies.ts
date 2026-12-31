'use server';

import { Subject } from '@/auth/Perspective/View/Schema/Subject.server';
import { read } from './read';

export async function allergies(subject: Subject) {
  return (await read(subject))?.allergies_symptoms ?? null;
}
