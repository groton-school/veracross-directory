'use server';

import Perspective from '@/auth/Perspective/Schema';
import { isRole } from '@/Person/Role';
import type Person from '@/Person/Schema';
import { XProp } from '@/Person/Schema/XProp';
import Composition from './Model.server';

export async function apply(perspective: Perspective, person: Person) {
  return person[XProp.Roles]
    .map((role) => role.role_id.description)
    .filter((role) => isRole(role))
    .map((role) =>
      perspective.subjects[role]
        ? Composition.from(perspective.subjects[role])
        : null
    )
    .reduce((applied, view) => {
      if (applied) {
        if (view) {
          return applied.merge(view);
        }
        return view;
      } else if (view) {
        return view;
      }
      return null;
    }, null)
    ?.toSchema();
}
