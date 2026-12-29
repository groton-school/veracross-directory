import 'server-only';

import type { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { ContactInfo } from '@/Person/ContactInfo/meta.server';
import { Household } from '@/Person/Household/meta.server';
import { NamePronunciation } from '@/Person/NamePronunciation/meta.server';
import { Parent } from '@/Person/Parent/meta.server';
import { Photo } from '@/Person/Photo/meta.server';
import { StaffFaculty } from '@/Person/StaffFaculty/meta.server';
import { Alerts } from '@/Person/Student/Alerts/meta.server';
import { Student } from '@/Person/Student/meta.server';
import { JSONObject } from '@battis/typescript-tricks';

export const map: Record<string, Metadata<JSONObject> | undefined> = {
  [Parent.name]: Parent,
  [StaffFaculty.name]: StaffFaculty,
  [Student.name]: Student,

  [Photo.name]: Photo,
  [NamePronunciation.name]: NamePronunciation,
  [Alerts.name]: Alerts,
  [ContactInfo.name]: ContactInfo,
  [Household.name]: Household
};
