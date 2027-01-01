import type { read } from '../Actions/read';

type Person = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type Person as default };
