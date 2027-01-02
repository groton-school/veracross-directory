import { user } from '@/auth/Session/Actions/user';
import Person from '@/Person/Component';
import Skeleton from '@/Person/Component/Skeleton';
import { notFound, unauthorized } from 'next/navigation';
import { Suspense } from 'react';

type Props = PageProps<'/profile/[person_id]'>;

export default function Profile(props: Props) {
  return (
    <Suspense fallback={<Skeleton />}>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ params }: Props) {
  let { person_id } = await params;
  if (person_id.toLowerCase() === 'me') {
    const _user = await user();

    if (!_user?.id) unauthorized();

    person_id = _user.sub;
  }
  const id = parseInt(person_id);

  if (Number.isNaN(id)) notFound();

  return <Person id={id} />;
}
