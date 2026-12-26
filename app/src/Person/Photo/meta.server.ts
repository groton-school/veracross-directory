import 'server-only';

import { Metadata } from '@/auth/Perspective/View/Source/Metadata.server';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const Photo = new Metadata(
  Veracross.Data.PersonPhotos.LIST_SCOPE,
  read,
  'Photo'
);
