import Parent from '@/Person/Parent/Loader';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/parent/[parent_id]'>) {
  const { parent_id } = await params;
  const id = parseInt(parent_id);
  return (
    <Impersonate roles={['current_families', 'current_program_families']}>
      <Parent id={id} />
    </Impersonate>
  );
}
