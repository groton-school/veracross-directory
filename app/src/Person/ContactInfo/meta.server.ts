import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const ContactInfo = new Metadata(
  Veracross.Data.ContactInfo.READ_SCOPE,
  read,
  'Individual Contact Information'
);
