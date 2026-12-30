import Binding from '@/auth/Perspective/View/Source/Binding/Schema.server';
import { ArrayElement, ascendingOrder } from '@battis/typescript-tricks';
import { Veracross } from '@delegated-token/veracross';

const binding: Binding<
  ArrayElement<Veracross.Data.Directory.Student.StudentExpandedCollection>
> = {
  label: 'Student Directory Search Results',
  name: Veracross.Data.Directory.Student.LIST_SCOPE,
  search: async (names) =>
    await Veracross.Data.Directory.Student.list({
      query: { names },
      header: { 'X-API-Value-Lists': 'include' }
    })
};

export { binding as default };
