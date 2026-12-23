import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';
import Properties from './Properties';

export default async function NamePronunciation({
  id,
  ...props
}: Identifier & Properties) {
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
