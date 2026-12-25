'use client';

import { Scaleable, scaleTo } from '@/Format/Scaleable';
import { usePerson } from '@/Person/Context';
import { XProp } from '@/Person/Schema/XProp';
import Image from 'next/image';
import Schema from '../Schema';
import icon from './noun-ear-1616239.svg';

type Props = { namePronunciation: Schema } & Scaleable;

export default function NamePronunciation({ namePronunciation, size }: Props) {
  const { person } = usePerson();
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
