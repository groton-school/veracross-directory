import Person from '@/Person/Loader';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/person/[person_id]'>) {
  const { person_id } = await params;
  const id = parseInt(person_id);
  return (
    <Impersonate
      roles={['current_families', 'current_program_families', 'faculty']}
    >
      <Person id={id} />
    </Impersonate>
  );
}
