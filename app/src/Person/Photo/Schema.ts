import type { read } from './Actions';

type Photo = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type Photo as default };
