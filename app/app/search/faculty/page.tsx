import Skeleton from '@/Directory/Component/Skeleton';
import Faculty from '@/Directory/Faculty/Component';
import { Suspense } from 'react';

type Props = PageProps<'/search/faculty'>;

export default async function StaffFacultyDirectorySearch(props: Props) {
  return (
    <Suspense fallback={<Skeleton />}>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ searchParams }: Props) {
  const { query } = await searchParams;
  return <Faculty query={Array.isArray(query) ? query.shift() : query} />;
}
