'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useScale } from '@/Format/Scale';
import { PlaceholderStyle, TransparentPixelDataUrl } from '@/lib/Settings';
import { useName } from '@/Person/Name/Context';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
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
  const name = useName();

  useEffect(() => {
    if (data) return;
    read(subject).then(setNamePronunciation);
  }, [subject]);

  if (namePronunciation === null) return null;

  const play = () => {
    const audio = new Audio(namePronunciation?.value?.value);
    audio.play();
  };

  return (
    <Button
      variant="link"
      {...(namePronunciation ? { disabled: true } : {})}
      onClick={play}
      className={`p-0 name-pronunciation${namePronunciation === undefined ? ` ${PlaceholderStyle}` : ''}`}
    >
      <Image
        src={namePronunciation ? icon : TransparentPixelDataUrl}
        {...(namePronunciation
          ? { className: 'placeholder', alt: '' }
          : {
              alt: `Click to hear ${(name && name.informal_name) || 'name'} pronounced`
            })}

        style={{
          objectFit: 'cover',
          ...scale
        }}
      />
    </Button>
  );
}
