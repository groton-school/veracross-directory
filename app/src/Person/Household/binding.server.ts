import 'server-only';

import Binding from '@/auth/Perspective/View/Source/Binding/Schema';
import { read as readPerson } from '@/Person/Actions/read';
import { Veracross } from '@delegated-token/veracross';
import Household from './Component';

const binding = {
  label: 'Household Contact Information',
  name: Veracross.Data.Households.READ_SCOPE,
  read: async (id) => {
    const person = await readPerson(id);
    if (person?.household_id?.value) {
      return await Veracross.Data.Households.read({
        id: person.household_id.value,
        header: { 'X-API-Value-Lists': 'include' }
      });
    }
    return null;
  },
  transform: (v) => v,
  component: Household
} satisfies Binding<Veracross.Data.Households.ReadHouseholdExpanded>;

export { binding as default };
