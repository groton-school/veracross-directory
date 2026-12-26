import { Metadata } from '@/auth/Perspective/View/Source/Metadata';
import { Veracross } from '@delegated-token/veracross';
import { read } from './Actions';

export const NamePronunciation = new Metadata(
  Veracross.Data.PersonReferenceNumber.LIST_SCOPE + '#3102',
  read,
  'Name Pronunciation'
);
