import 'server-only';

import type Role from '@/Person/Role';
import type Schema from './Schema.server';
import { merge } from './View/Composition/Actions/merge.server';
import type Composition from './View/Composition/Schema.server';
import type View from './View/Schema';

export default class Perspective implements Schema {
  public readonly subjects: Partial<Record<Role, Composition>> = {};

  public constructor(public readonly viewers: Role[]) {}

  public add({ id, viewer, subject, sources }: View) {
    this.subjects[viewer] = merge(
      { ids: [id], viewers: [viewer], subjects: [subject], sources },
      this.subjects[viewer]
    );
  }
}
