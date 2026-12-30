'use client';

import { useScale } from '@/Format/Scale';
import { usePerson } from '@/Person/Context';
import { XProp } from '@/Person/Schema/XProp';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import { read } from '../Actions';
import type Schema from '../Schema';
import icon from './noun-ear-1616239.svg';

export default function NamePronunciation() {
  const scale = useScale();
  const [namePronunciation, setNamePronunciation] = useState<
    Schema | null | undefined
  >(undefined);
  const { person } = usePerson();

  useEffect(() => {
    read(person).then(setNamePronunciation);
  }, [person]);

  if (namePronunciation === undefined) {
    return <Spinner style={scale} />;
  } else if (namePronunciation) {
    const play = () => {
      const audio = new Audio(namePronunciation.value?.value);
      audio.play();
    };

    return (
      <span onClick={play} className="name-pronunciation">
        <Image
          src={icon}
          alt={`Click to hear ${person[XProp.InformalName]?.value || 'this person’s name'} pronounced`}
          style={{
            objectFit: 'cover',
            ...scale
          }}
        />
      </span>
    );
  }
  return null;
}
