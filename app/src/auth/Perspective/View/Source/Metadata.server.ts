import 'server-only';

import Example from './Example/Schema';

export class Metadata {
  public constructor(
    public readonly name: string,
    public readonly read: (id: number) => Promise<Example>,
    public readonly label?: string
  ) {}
}
