import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const StaffFaculty = new Metadata(
  Veracross.Data.StaffFaculty.READ_SCOPE,
  read,
  'Faculty & Staff Personal Information'
);
