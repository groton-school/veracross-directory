import type { read } from './Actions';

type Household = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type Household as default };
