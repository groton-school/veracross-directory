import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { notFound } from 'next/navigation';
import { read } from './Actions/read';
import Component from './Component';

export default async function Parent({ id }: Identifier) {
  const person = await read(id);
  if (person) {
    return (
      <Debug value={{ parent: person }}>
        <Component person={person} />
      </Debug>
    );
  }
  notFound();
}
