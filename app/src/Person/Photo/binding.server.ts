import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';
import Photo from './Component';

const binding = {
  label: 'Photo',
  name: Veracross.Data.PersonPhotos.LIST_SCOPE,
  read: (person_id) =>
    Veracross.Data.PersonPhotos.list({ query: { person_id } }),
  transform: (data) => {
    if (!data) return null;
    const [first] = descendingOrder(data).by('last_modified_date');
    return first ?? null;
  },
  component: Photo
} satisfies Binding<Veracross.Data.PersonPhotos.ListPersonPhotoCollection>;

export { binding as default };
