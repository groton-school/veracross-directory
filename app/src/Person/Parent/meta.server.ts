import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const Parent = new Metadata(
  Veracross.Data.Parents.READ_SCOPE,
  read,
  'Parent Personal Information'
);
