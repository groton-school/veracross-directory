import { Debug } from '@/Format/Debug';
import { Scaleable } from '@/Format/Scaleable';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';

export default async function NamePronunciation({
  id,
  ...props
}: Identifier & Scaleable) {
  const namePronunciation = await read(id);
  if (namePronunciation) {
    return (
      <Debug value={{ namePronunciation }}>
        <Component namePronunciation={namePronunciation} {...props} />
      </Debug>
    );
  }
  return null;
}
