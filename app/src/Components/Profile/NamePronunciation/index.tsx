import { getNamePronunciation } from '@/Actions/getNamePronunciation';
import { PersonProps } from '@/Components/Profile/PersonProps';
import { Debug } from '@/Components/Utility/Debug';
import { Player } from './Player';

import './styles.scss';

import { Scaleable } from '@/lib/Styles/scaleTo';
import { Suspense } from 'react';

interface Props extends PersonProps, Scaleable {}

export function NamePronunciation(props: Props) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ person, size = 1 }: Props) {
  const namePronunciation = await getNamePronunciation(person.id);
  if (namePronunciation) {
    return (
      <Debug value={{ namePronunciation }}>
        <Player
          person={person}
          namePronunciation={namePronunciation}
          size={size}
        />
      </Debug>
    );
  }
  return null;
}
