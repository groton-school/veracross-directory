import Skeleton from '@/Directory/Component/Skeleton';
import Staff from '@/Directory/Staff/Component';
import { Suspense } from 'react';

type Props = PageProps<'/search/staff'>;

export default async function StaffFacultyDirectorySearch(props: Props) {
  return (
    <Suspense fallback={<Skeleton />}>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ searchParams }: Props) {
  const { query } = await searchParams;
  return <Staff query={Array.isArray(query) ? query.shift() : query} />;
}
