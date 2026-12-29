import 'server-only';

import { Binding } from '@/auth/Perspective/View/Source/Schema/Binding.server';
import { read as readPerson } from '@/Person/Actions';
import { Veracross } from '@delegated-token/veracross';

const binding: Binding<Veracross.Data.Households.ReadHouseholdExpanded> = {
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
  }
};

export { binding as default };
