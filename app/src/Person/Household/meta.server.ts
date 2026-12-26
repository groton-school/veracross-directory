import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const Household = new Metadata(
  Veracross.Data.Households.READ_SCOPE,
  read,
  'Household Contact Information'
);
