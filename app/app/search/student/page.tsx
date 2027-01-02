import Skeleton from '@/Directory/Component/Skeleton';
import StudentDirectory from '@/Directory/Student/Component';
import { Suspense } from 'react';

type Props = PageProps<'/search/student'>;

export default async function StudentDirectorySearch(props: Props) {
  return (
    <Suspense fallback={<Skeleton />}>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ searchParams }: Props) {
  const { query } = await searchParams;
  return (
    <StudentDirectory query={Array.isArray(query) ? query.shift() : query} />
  );
}
