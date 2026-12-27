import 'server-only';

import type Perspective from '@/auth/Perspective/Schema.server';
import { isRole } from '@/Person/Role';
import type Person from '@/Person/Schema';
import { XProp } from '@/Person/Schema/XProp';
import * as Composition from '../View/Composition/Actions/merge.server';
import type Schema from '../View/Composition/Schema.server';

export function apply(
  perspective: Perspective,
  person: Person
): Schema | undefined {
  return person[XProp.Roles]
    .map((role) => role.role_id.description)
    .filter((role) => isRole(role))
    .map((role) => perspective.subjects[role])
    .filter((composition) => !!composition)
    .reduce(
      (result: Schema | undefined, composition) =>
        Composition.merge(composition, result),
      undefined
    );
}
