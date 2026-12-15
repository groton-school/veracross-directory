import { Profile } from '@/Components/Profile';
import { Suspense } from 'react';
import { Spinner } from 'react-bootstrap';

type Props = PageProps<'/oBUeLVnn24XCar3xTjz42QBox4ZAKV3A/person/[person_id]'>;

export default function Page(props: Props) {
  return (
    <Suspense fallback={<Spinner />}>
      <LoadPerson {...props} />
    </Suspense>
  );
}

async function LoadPerson({ params }: Props) {
  const { person_id } = await params;
  return <Profile id={parseInt(person_id)} />;
}
