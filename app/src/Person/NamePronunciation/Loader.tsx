import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import NamePronunciation from './Component';
import Properties from './Properties';

export default async function Loader({
  id,
  ...props
}: Identifier & Properties) {
  const namePronunciation = await read(props.person.id);
  if (namePronunciation) {
    return (
      <Debug value={{ namePronunciation }}>
        <NamePronunciation namePronunciation={namePronunciation} {...props} />
      </Debug>
    );
  }
  return null;
}
