import Student from '@/Person/Student/Loader';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/student/[student_id]'>) {
  const { student_id } = await params;
  const id = parseInt(student_id);
  return (
    <Impersonate roles={['current_families', 'current_program_families']}>
      <Student id={id} />
    </Impersonate>
  );
}
