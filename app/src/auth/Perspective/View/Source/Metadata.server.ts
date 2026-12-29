import 'server-only';

import { MinimalPerson } from '@/auth/Perspective/Schema.server';

export class Metadata<T> {
  public constructor(
    public readonly name: string,
    public readonly read: (person: MinimalPerson) => Promise<T | null>,
    public readonly label?: string
  ) {}
}
