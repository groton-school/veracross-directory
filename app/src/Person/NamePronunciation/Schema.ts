import type { read } from './Actions';

type NamePronunciation = NonNullable<Awaited<ReturnType<typeof read>>>;

export { type NamePronunciation as default };
