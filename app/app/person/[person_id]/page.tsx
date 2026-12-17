import { Profile } from '@/Components/Profile';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';
import { Suspense } from 'react';
import { Spinner } from 'react-bootstrap';

export const instant = false;

type Props = PageProps<'/person/[person_id]'>;

export default function Page(props: Props) {
  return (
    <Impersonate
      roles={['current_families', 'current_program_families', 'faculty']}
    >
      <Suspense fallback={<Spinner />}>
        <LoadPerson {...props} />
      </Suspense>
    </Impersonate>
  );
}

async function LoadPerson({ params }: Props) {
  const { person_id } = await params;
  return <Profile id={parseInt(person_id)} />;
}
