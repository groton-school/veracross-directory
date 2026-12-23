'use server';

import { formatNames } from '@/Person/Schema/FormattedNames';
import { XProp } from '@/Person/Schema/XProp';
import { Veracross } from '@delegated-token/veracross';
import Student from '../Schema';

export async function read(id: number): Promise<Student | undefined> {
  const student = await Veracross.Data.Students.read({
    id,
    header: { 'X-API-Value-Lists': 'include' }
  });

  return formatNames(student, {
    [XProp.FormalName]: [
      '...',
      student?.graduation_year ? `‘${student.graduation_year % 100}` : null
    ]
  });
}
