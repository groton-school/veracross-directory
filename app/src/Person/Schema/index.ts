import { ComponentPropsWithRef } from 'react';
import type { read } from '../Actions';

type Person = NonNullable<Awaited<ReturnType<typeof read>>>;

export type PropsWithPerson = { person: Person };

export { type Person as default };
