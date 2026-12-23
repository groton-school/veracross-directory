import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Photo from './Component';
import Properties from './Properties';

export default async function Loader({
  id,
  ...props
}: Identifier & Properties) {
  const photo = await read(id);
  if (photo) {
    return (
      <Debug value={{ photo }}>
        <Photo photo={photo} {...props} />
      </Debug>
    );
  }
  return null;
}
