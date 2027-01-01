'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useScale } from '@/Format/Scale';
import { PlaceholderStyle, TransparentPixelDataUrl } from '@/lib/Settings';
import { useName } from '@/Person//Name/Context';
import { useEffect, useState } from 'react';
import Image from 'react-bootstrap/Image';
import read from './Actions/read.boilerplate';
import type Schema from './Schema.boilerplate';

type Props = { data?: Schema | null };

export default function Photo({ data }: Props) {
  const [photo, setPhoto] = useState<Schema | null | undefined>(data);
  const scale = useScale();
  const { subject } = useSubject();
  const name = useName();

  useEffect(() => {
    if (data) return;
    read(subject).then(setPhoto);
  }, [subject]);

  if (photo?.download_url === null) return null;

  return (
    <div
      className={`ratio ratio-1x1${photo === undefined ? ` ${PlaceholderStyle}` : ''}`}
      style={scale}
    >
      <Image
        src={photo?.download_url.value ?? TransparentPixelDataUrl}
        roundedCircle
        {...(photo === undefined
          ? { className: 'placeholder' }
          : {
              alt: `Photograph of ${(name && name.informal_name) || 'a person'}`
            })}
        style={{
          objectFit: 'cover',
          objectPosition: 'top center'
        }}
      />
    </div>
  );
}
