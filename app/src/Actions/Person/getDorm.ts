'use server';

import { Veracross } from '@delegated-token/veracross';
import { cacheLife } from 'next/cache';

async function getDorms() {
  'use cache';
  cacheLife('hours');

  return await Promise.all(
    (await Veracross.Data.Boarding.Dorms.list({})).map(async (dorm) => ({
      ...dorm,
      students: await Veracross.Data.Boarding.Dorms.Students.list({
        internal_dorm_id: dorm.id
      })
    }))
  );
}

export async function getDorm(id: number) {
  const dorms = await getDorms();
  for (const d of dorms) {
    const { students, ...dorm } = d;
    for (const student of students) {
      if (student.student_id === id) {
        return student;
      }
    }
  }
  return null;
}
