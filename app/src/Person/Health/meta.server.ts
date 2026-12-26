import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const Health = new Metadata(
  Veracross.Data.Health.Patients.READ_SCOPE,
  read,
  'Health Information'
);
