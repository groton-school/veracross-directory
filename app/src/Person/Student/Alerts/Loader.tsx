import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';

export default async function Alerts({ id }: Identifier) {
  const alerts = await read(id);
  return (
    <Debug value={{ alerts }}>
      <Component {...alerts} />
    </Debug>
  );
}
