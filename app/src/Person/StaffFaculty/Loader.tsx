import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { notFound } from 'next/navigation';
import { read } from './Actions/read';
import Component from './Component';

export async function StaffFaculty({ id }: Identifier) {
  const person = await read(id);
  if (person) {
    return (
      <Debug value={{ staffFaculty: person }}>
        <Component person={person} />
      </Debug>
    );
  }
  notFound();
}
