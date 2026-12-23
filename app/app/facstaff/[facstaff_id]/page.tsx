import { StaffFaculty } from '@/Person/StaffFaculty/Loader';
import { Impersonate } from '@delegated-token/authjs-veracross-impersonation/consumer/Impersonate';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/facstaff/[facstaff_id]'>) {
  const { facstaff_id } = await params;
  const id = parseInt(facstaff_id);
  return (
    <Impersonate role="faculty">
      <StaffFaculty id={id} />
    </Impersonate>
  );
}
