import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import StudentEntry from '../Component/Entry';

const binding = {
  label: 'Student Directory Search Results',
  name: Veracross.Data.Directory.Student.LIST_SCOPE,
  search: async (names) =>
    await Veracross.Data.Directory.Student.list({
      query: { names },
      header: { 'X-API-Value-Lists': 'include' }
    }),
  component: StudentEntry
} satisfies Binding<Veracross.Data.Directory.Student.StudentExpandedCollection>;

export { binding as default };
