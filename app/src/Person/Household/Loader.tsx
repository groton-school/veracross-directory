import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Household from './Component';

export default async function Loader({ id }: Identifier) {
  const household = await read(id);
  if (household) {
    return (
      <Debug value={{ household }}>
        <Household household={household} />
      </Debug>
    );
  }
  return null;
}
