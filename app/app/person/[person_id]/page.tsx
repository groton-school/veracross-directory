import Person from '@/Person/Component';

export const instant = false;

export default async function Page({
  params
}: PageProps<'/person/[person_id]'>) {
  const { person_id } = await params;
  const id = parseInt(person_id);
  return <Person id={id} />;
}
