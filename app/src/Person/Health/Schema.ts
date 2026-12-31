import { read } from './Actions/read';

type Health = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type Health as default };
