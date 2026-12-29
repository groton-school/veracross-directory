import 'server-only';

import { Binding } from '@/auth/Perspective/View/Source/Schema/Binding.server';
import { ArrayElement, descendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';

const binding: Binding<
  Veracross.Data.PersonPhotos.ListPersonPhotoCollection,
  ArrayElement<Veracross.Data.PersonPhotos.ListPersonPhotoCollection>
> = {
  label: 'Photo',
  name: Veracross.Data.PersonPhotos.LIST_SCOPE,
  read: (person_id) =>
    Veracross.Data.PersonPhotos.list({ query: { person_id } }),
  transform: (data) => {
    const [first] = descendingOrder(data || []).by('last_modified_date');
    return first ?? null;
  }
};

export { binding as default };
