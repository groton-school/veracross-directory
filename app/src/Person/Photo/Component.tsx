'use client';

import { useScale } from '@/Format/Scale';
import { Identifier } from '@/lib/Identifier';
import { useEffect, useState } from 'react';
import Image from 'react-bootstrap/Image';
import Spinner from 'react-bootstrap/Spinner';
import { usePerson } from '../Context';
import { XProp } from '../Schema/XProp';
import { read } from './Actions';
import Schema from './Schema';

export default function Photo({ id }: Identifier) {
  const [photo, setPhoto] = useState<Schema | undefined | null>(undefined);
  const { person } = usePerson();
  const scale = useScale();

  useEffect(() => {
    read(id).then(setPhoto);
  }, [id]);

  if (photo == undefined) {
    return <Spinner style={useScale()} />;
  } else if (photo) {
    return (
      <div className="ratio ratio-1x1" style={scale}>
        <Image
          src={photo.download_url}
          alt={`Photograph of ${person[XProp.InformalName]}`}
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
