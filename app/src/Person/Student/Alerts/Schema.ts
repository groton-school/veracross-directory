import type { read } from './Actions';

type Alerts = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type Alerts as default };
