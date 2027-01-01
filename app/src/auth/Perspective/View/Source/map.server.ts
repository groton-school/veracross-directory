import 'server-only';

import FacultyDirectory from '@/Directory/Faculty/binding.server';
import StaffDirectory from '@/Directory/Staff/binding.server';
import StudentDirectory from '@/Directory/Student/binding.server';
import ContactInfo from '@/Person/ContactInfo/binding.server';
import Health from '@/Person/Health/binding.server';
import Household from '@/Person/Household/binding.server';
import NamePronunciation from '@/Person/NamePronunciation/binding.server';
import Parent from '@/Person/Parent/binding.server';
import Photo from '@/Person/Photo/binding.server';
import StaffFaculty from '@/Person/StaffFaculty/binding.server';
import Alerts from '@/Person/Student/Alerts/binding.server';
import Student from '@/Person/Student/binding.server';
import type Binding from './Binding/Schema';

export const map: Partial<Record<string, Binding<any>>> = {
  [Parent.name]: Parent,
  [StaffFaculty.name]: StaffFaculty,
  [Student.name]: Student,

  [Health.name]: Health,
  [Photo.name]: Photo,
  [NamePronunciation.name]: NamePronunciation,
  [Alerts.name]: Alerts,
  [ContactInfo.name]: ContactInfo,
  [Household.name]: Household,

  [StudentDirectory.name]: StudentDirectory,
  [FacultyDirectory.name]: FacultyDirectory,
  [StaffDirectory.name]: StaffDirectory
};
