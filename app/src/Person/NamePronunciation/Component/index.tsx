'use client';

import { useScale } from '@/Format/Scale';
import { Identifier } from '@/lib/Identifier';
import { usePerson } from '@/Person/Context';
import { XProp } from '@/Person/Schema/XProp';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import { read } from '../Actions';
import Schema from '../Schema';
import icon from './noun-ear-1616239.svg';

export default function NamePronunciation({ id }: Identifier) {
  const { person } = usePerson();
  const scale = useScale();
  const [namePronunciation, setNamePronunciation] = useState<
    Schema | null | undefined
  >(undefined);
  useEffect(() => {
    read(id).then(setNamePronunciation);
  }, [id]);

  if (namePronunciation === undefined) {
    return <Spinner style={scale} />;
  } else if (namePronunciation) {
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
            ...scale
          }}
        />
      </span>
    );
  }
  return null;
}
