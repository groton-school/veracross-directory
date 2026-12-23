import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';
import Properties from './Properties';

export default async function Photo({ id, ...props }: Identifier & Properties) {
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
