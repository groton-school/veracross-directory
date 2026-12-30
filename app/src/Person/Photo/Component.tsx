'use client';

import { useScale } from '@/Format/Scale';
import { useEffect, useState } from 'react';
import Image from 'react-bootstrap/Image';
import Spinner from 'react-bootstrap/Spinner';
import { usePerson } from '../Context';
import { XProp } from '../Schema/XProp';
import { read } from './Actions';
import type Schema from './Schema';

export default function Photo() {
  const [photo, setPhoto] = useState<Schema | undefined | null>(undefined);
  const scale = useScale();
  const { person } = usePerson();

  useEffect(() => {
    read(person).then(setPhoto);
  }, [person]);

  if (photo == undefined) {
    return <Spinner style={useScale()} />;
  } else if (photo.download_url) {
    return (
      <div className="ratio ratio-1x1" style={scale}>
        <Image
          src={photo.download_url.value}
          alt={`Photograph of ${person[XProp.InformalName]?.value || 'a person'}`}
          roundedCircle
          style={{
            objectFit: 'cover',
            objectPosition: 'top center'
          }}
        />
      </div>
    );
  }
  return null;
}
