import { Scaleable, scaleTo } from '@/Format/Scaleable';
import { Image } from 'react-bootstrap';
import { usePerson } from '../Context';
import { XProp } from '../Schema/XProp';
import Schema from './Schema';

type Props = { photo: Schema } & Scaleable;

export default function Photo({ photo, size }: Props) {
  const { person } = usePerson();
  return (
    <div className="ratio ratio-1x1" style={scaleTo(size)}>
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
