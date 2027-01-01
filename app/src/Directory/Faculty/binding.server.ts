import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { Veracross } from '@delegated-token/veracross';
import Entry from '../Component/Entry';

const binding = {
  label: 'Faculty Directory Search Results',
  name: Veracross.Data.Directory.StaffFaculty.LIST_SCOPE + '#faculty',
  search: async (names) =>
    await Veracross.Data.Directory.StaffFaculty.list({
      query: {
        names,
        department:
          'Acade;Admis;Alum;Arts;Athl;Class;Psych;Deans;Engl;Glob;Head;Histo;Insti;Libr;Lang;Musi;Thea;Relig;Resid;Sci;Spirit;Visual'
      }
    }),
  component: Entry
} satisfies Binding<Veracross.Data.Directory.StaffFaculty.StaffFacultyCollection>;

export { binding as default };
