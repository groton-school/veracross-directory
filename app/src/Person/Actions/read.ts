'use server';

import { apply as applyPerspective } from '@/auth/Perspective/Actions/apply.server';
import { current as currentPerspective } from '@/auth/Perspective/Actions/current.server';
import * as Binding from '@/auth/Perspective/View/Source/Binding/Actions/read.server';
import type Source from '@/auth/Perspective/View/Source/Schema';
import type { Subject } from '@/auth/Perspective/View/Subject/Schema.server';
import { Veracross } from '@delegated-token/veracross';
import { cache } from 'react';
import parent from '../Parent/binding.server';
import { XProp } from '../Schema/XProp';
import staffFaculty from '../StaffFaculty/binding.server';
import student from '../Student/binding.server';

const binding = {
  Student: (subject: Subject, source?: Source | null) =>
    Binding.read(student, subject, source),
  Parent: (subject: Subject, source?: Source | null) =>
    Binding.read(parent, subject, source),
  Faculty: (subject: Subject, source?: Source | null) =>
    Binding.read(staffFaculty, subject, source),
  Staff: (subject: Subject, source?: Source | null) =>
    Binding.read(staffFaculty, subject, source)
};

export async function _read(id: number, source?: Source | null) {
  try {
    const perspective = await currentPerspective();
    if (perspective) {
      const roles = await Veracross.Data.PersonRoles.list({
        query: { person_id: id },
        header: { 'X-API-Value-Lists': 'include' }
      });
      const subject: Subject = { id, [XProp.Roles]: roles };
      const view = applyPerspective(perspective, subject);
      if (view) {
        const data = (
          await Promise.all(
            view.subjects.map(async (role) => {
              return await binding[role](subject, source);
            })
          )
        )
          .filter((data) => !!data)
          .reduce(extend);
        return { ...data, ...subject };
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
