'use server';

import { read as ContactInfo } from '@/Person/ContactInfo/Actions/read';
import { read as Health } from '@/Person/Health/Actions/read';
import { read as Household } from '@/Person/Household/Actions/read';
import { read as NamePronunciation } from '@/Person/NamePronunciation/Actions/read';
import { read as Parent } from '@/Person/Parent/Actions/read';
import { read as Photo } from '@/Person/Photo/Actions/read';
import { read as StaffFaculty } from '@/Person/StaffFaculty/Actions/read';
import { read as Student } from '@/Person/Student/Actions/read';
import { read as Alerts } from '@/Person/Student/Alerts/Actions/read';
import type Example from '@/Perspective/View/Source/Example/Schema';
import type Source from '@/Perspective/View/Source/Schema';
import { Veracross } from '@delegated-token/veracross';

const map: Record<string, (id: number) => Promise<Example>> = {
  [Veracross.Data.Parents.READ_SCOPE]: Parent,
  [Veracross.Data.StaffFaculty.READ_SCOPE]: StaffFaculty,
  [Veracross.Data.Students.READ_SCOPE]: Student,

  [Veracross.Data.PersonPhotos.LIST_SCOPE]: Photo,
  [Veracross.Data.PersonReferenceNumber.LIST_SCOPE + '#3102']:
    NamePronunciation,
  [Veracross.Data.Academics.StudentAlerts.READ_SCOPE]: Alerts,
  [Veracross.Data.ContactInfo.READ_SCOPE]: ContactInfo,
  [Veracross.Data.Households.READ_SCOPE]: Household,
  [Veracross.Data.Health.Patients.READ_SCOPE]: Health
};

export async function read({ name, exampleId }: Omit<Source, 'properties'>) {
  if (exampleId && name in map) {
    return await map[name](exampleId);
  }
  return undefined;
}
