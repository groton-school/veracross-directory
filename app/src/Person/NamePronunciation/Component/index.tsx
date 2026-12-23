'use client';

import { scaleTo } from '@/Format/Scaleable';
import { XProp } from '@/Person/Schema/XProp';
import Image from 'next/image';
import Properties from '../Properties';
import Schema from '../Schema';
import icon from './noun-ear-1616239.svg';

type Props = Properties & { namePronunciation: Schema };

export default function NamePronunciation({
  person,
  namePronunciation,
  size
}: Props) {
  const play = () => {
    const audio = new Audio(namePronunciation.value);
    audio.play();
  };

  return (
    <span onClick={play} className="name-pronunciation">
      <Image
        src={icon}
        alt={`Click to hear ${person[XProp.InformalName]} pronounced`}
        style={{
          objectFit: 'cover',
          ...scaleTo(size)
        }}
      />
    </span>
  );
}
