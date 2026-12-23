import { Debug } from '@/Format/Debug';
import { read } from './Actions/read';
import Person from './Component';

export default async function Loader({ id }: { id: number }) {
  const person = await read(id);
  return (
    <Debug value={{ person }}>
      <Person person={person} />
    </Debug>
  );
}
