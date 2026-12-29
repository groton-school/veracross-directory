import type { read } from './Actions';

type ContactInfo = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type ContactInfo as default };
