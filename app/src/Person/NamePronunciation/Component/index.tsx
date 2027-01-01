'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useScale } from '@/Format/Scale';
import { usePerson } from '@/Person/Context';
import Person from '@/Person/Schema';
import { XProp } from '@/Person/Schema/XProp';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Spinner from 'react-bootstrap/Spinner';
import read from '../Actions/read.boilerplate';
import type Schema from '../Schema.boilerplate';
import icon from './noun-ear-1616239.svg';

type Props = { data?: Schema | null };

export default function NamePronunciation({ data }: Props) {
  const scale = useScale();
  const [namePronunciation, setNamePronunciation] = useState<
    Schema | null | undefined
  >(data);
  const { subject } = useSubject();

  let person: Person | undefined = undefined;
  try {
    const ctx = usePerson();
    person = ctx.person;
  } catch (_) {
    // no person provider available
  }

  useEffect(() => {
    if (!data) return;
    read(subject).then(setNamePronunciation);
  }, [subject]);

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
          alt={`Click to hear ${(person && person[XProp.InformalName]?.value) || 'this person’s name'} pronounced`}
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
