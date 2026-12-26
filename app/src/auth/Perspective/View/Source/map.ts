import 'server-only';

import type { Metadata } from '@/auth/Perspective/View/Source/Metadata';
import { ContactInfo } from '@/Person/ContactInfo/meta';
import { Health } from '@/Person/Health/meta';
import { Household } from '@/Person/Household/meta';
import { NamePronunciation } from '@/Person/NamePronunciation/meta';
import { Parent } from '@/Person/Parent/meta';
import { Photo } from '@/Person/Photo/meta';
import { StaffFaculty } from '@/Person/StaffFaculty/meta';
import { Alerts } from '@/Person/Student/Alerts/meta';
import { Student } from '@/Person/Student/meta';

export const map: Record<string, Metadata | undefined> = {
  [Parent.name]: Parent,
  [StaffFaculty.name]: StaffFaculty,
  [Student.name]: Student,

  [Photo.name]: Photo,
  [NamePronunciation.name]: NamePronunciation,
  [Alerts.name]: Alerts,
  [ContactInfo.name]: ContactInfo,
  [Household.name]: Household,
  [Health.name]: Health
};
