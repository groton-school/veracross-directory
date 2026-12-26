import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const Student = new Metadata(
  Veracross.Data.Students.READ_SCOPE,
  read,
  'Student Personal Information'
);
