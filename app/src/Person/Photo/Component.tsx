import { scaleTo } from '@/Format/Scaleable';
import { Image } from 'react-bootstrap';
import Properties from './Properties';
import Schema from './Schema';

type Props = Properties & { photo: Schema };

export default function Photo({ person, photo, size }: Props) {
  return (
    <div className="ratio ratio-1x1" style={scaleTo(size)}>
      <Image
        src={photo.download_url}
        alt={`Photograph of ${person.informal_name}`}
        roundedCircle
        style={{
          objectFit: 'cover',
          objectPosition: 'top center'
        }}
      />
    </div>
  );
}
