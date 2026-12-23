import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';

export default async function Household({ id }: Identifier) {
  const household = await read(id);
  if (household) {
    return (
      <Debug value={{ household }}>
        <Component household={household} />
      </Debug>
    );
  }
  return null;
}
