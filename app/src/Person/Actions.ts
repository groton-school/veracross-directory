'use server';

import { apply as applyPerspective } from '@/auth/Perspective/Actions/apply.server';
import { current as currentPerspective } from '@/auth/Perspective/Actions/current.server';
import type { MinimalPerson } from '@/auth/Perspective/Schema.server';
import { Provider, Veracross } from '@delegated-token/veracross';
import { cache } from 'react';
import { Parent } from './Parent/meta.server';
import { XProp } from './Schema/XProp';
import { StaffFaculty } from './StaffFaculty/meta.server';
import { Student } from './Student/meta.server';

const meta = {
  Student: Student,
  Parent: Parent,
  Faculty: StaffFaculty,
  Staff: StaffFaculty
};

export async function _read(id: number) {
  try {
    const perspective = await currentPerspective();
    if (perspective) {
      const roles = await Veracross.Data.PersonRoles.list({
        query: { person_id: id },
        header: { 'X-API-Value-Lists': 'include' }
      });
      const person: MinimalPerson = { id, [XProp.Roles]: roles };
      const view = applyPerspective(perspective, person);
      if (view) {
        const data = (
          await Promise.all(
            view.subjects.map(async (subject) => {
              return await meta[subject].read(person);
            })
          )
        )
          .filter((data) => !!data)
          .reduce(extend);
        return { ...data, ...person };
      }
    }
  } catch (cause) {
    throw new Error(`Error reading person`, { cause });
  }
  return null;
}

function extend<B extends {}, E extends {}>(
  base: B,
  extension: E
): B & Partial<Omit<E, 'id'>> {
  return Object.assign(
    base,
    Object.fromEntries(
      Object.entries(extension).filter(
        ([name, value]) => name !== 'id' && !!value
      )
    )
  );
}

export const read = cache(_read);
