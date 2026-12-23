import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Alerts from './Component';

export default async function Loader({ id }: Identifier) {
  const alerts = await read(id);
  return (
    <Debug value={{ alerts }}>
      <Alerts {...alerts} />
    </Debug>
  );
}
