import type { read } from '../Actions';

type Person = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type Person as default };
