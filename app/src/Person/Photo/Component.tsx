'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useScale } from '@/Format/Scale';
import Person from '@/Person/Schema';
import { useEffect, useState } from 'react';
import Image from 'react-bootstrap/Image';
import Spinner from 'react-bootstrap/Spinner';
import { usePerson } from '../Context';
import { XProp } from '../Schema/XProp';
import read from './Actions/read.boilerplate';
import type Schema from './Schema.boilerplate';

type Props = { data?: Schema | null };

export default function Photo({ data }: Props) {
  const [photo, setPhoto] = useState<Schema | null | undefined>(data);
  const scale = useScale();
  const { subject } = useSubject();

  let person: Person | undefined = undefined;
  try {
    const ctx = usePerson();
    person = ctx.person;
  } catch (_) {
    // no person provider available
  }

  useEffect(() => {
    if (data) return;
    read(subject).then(setPhoto);
  }, [subject]);

  if (photo == undefined) {
    return <Spinner style={useScale()} />;
  } else if (photo.download_url) {
    return (
      <div className="ratio ratio-1x1" style={scale}>
        <Image
          src={photo.download_url.value}
          alt={`Photograph of ${(person && person[XProp.InformalName]?.value) || 'a person'}`}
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
