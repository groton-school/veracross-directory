import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const Alerts = new Metadata(
  Veracross.Data.Academics.StudentAlerts.READ_SCOPE,
  read,
  'Student Alerts'
);
