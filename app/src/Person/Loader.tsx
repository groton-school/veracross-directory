import { Debug } from '@/Format/Debug';
import { notFound } from 'next/navigation';
import { read } from './Actions/read';
import Person from './Component';

export default async function Loader({ id }: { id: number }) {
  const person = await read(id);
  console.log({ loader: person });
  if (person) {
    return (
      <Debug value={{ person }}>
        <Person person={person} />
      </Debug>
    );
  }
  notFound();
}
