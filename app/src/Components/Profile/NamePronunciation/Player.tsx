'use client';

import type { NamePronunciation } from '@/Actions/getNamePronunciation';
import { PersonProps } from '@/Components/Profile/PersonProps';
import { Scaleable, scaleTo } from '@/lib/Styles/scaleTo';
import Image from 'next/image';
import icon from './noun-ear-1616239.svg';

interface Props extends PersonProps, Scaleable {
  namePronunciation: NamePronunciation;
}

export function Player({ person, namePronunciation, size }: Props) {
  const play = () => {
    const audio = new Audio(namePronunciation.value);
    audio.play();
  };

  return (
    <span onClick={play} className="name-pronunciation">
      <Image
        src={icon}
        alt={`Click to hear ${person.informal_name} pronounced`}
        style={{
          objectFit: 'cover',
          ...scaleTo(size)
        }}
      />
    </span>
  );
}
