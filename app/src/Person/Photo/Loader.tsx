import { Debug } from '@/Format/Debug';
import { Scaleable } from '@/Format/Scaleable';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';

export default async function Photo({ id, ...props }: Identifier & Scaleable) {
  const photo = await read(id);
  if (photo) {
    return (
      <Debug value={{ photo }}>
        <Component photo={photo} {...props} />
      </Debug>
    );
  }
  return null;
}
