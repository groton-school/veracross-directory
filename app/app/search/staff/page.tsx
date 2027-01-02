import Skeleton from '@/Directory/Component/Skeleton';
import StaffDirectory from '@/Directory/Staff/Component';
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
  return (
    <StaffDirectory query={Array.isArray(query) ? query.shift() : query} />
  );
}
