import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import FacultyEntry from '../Component/Entry';

const binding = {
  label: 'Faculty Directory Search Results',
  name: Veracross.Data.Directory.StaffFaculty.LIST_SCOPE + '#faculty',
  search: async (names) =>
    await Veracross.Data.Directory.StaffFaculty.list({
      query: {
        names
      }
    }),
  component: FacultyEntry
} satisfies Binding<Veracross.Data.Directory.StaffFaculty.StaffFacultyCollection>;

export { binding as default };
