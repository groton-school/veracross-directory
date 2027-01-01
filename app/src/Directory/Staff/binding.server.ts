import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import Entry from '../Component/Entry';

const binding = {
  label: 'Staff Directory Search Results',
  name: Veracross.Data.Directory.StaffFaculty.LIST_SCOPE + '#staff',
  search: async (names) =>
    await Veracross.Data.Directory.StaffFaculty.list({
      query: {
        names,
        department:
          'Alumni;Athle;Building;Business;Counsel;Deans;Dining;Head;Health;House;Library;Music Lessons'
      }
    }),
  component: Entry
} satisfies Binding<Veracross.Data.Directory.StaffFaculty.StaffFacultyCollection>;

export { binding as default };
