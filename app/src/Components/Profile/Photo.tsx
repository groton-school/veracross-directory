import { getPhoto } from '@/Actions/getPhoto';
import { Debug } from '@/Components/Utility/Debug';
import { Scaleable, scaleTo } from '@/lib/Styles/scaleTo';
import { transparentPixel } from '@/lib/transparentPixel';
import { Suspense } from 'react';
import { Image, Placeholder } from 'react-bootstrap';
import { PersonProps } from './PersonProps';

interface Props extends PersonProps, Scaleable {}

export function Photo({ size = 1, ...props }: Props) {
  return (
    <Suspense
      fallback={
        <div
          className="ratio ratio-1x1 placeholder placeholder-glow"
          style={scaleTo(size)}
        >
          <Image
            src={transparentPixel}
            roundedCircle
            style={{
              objectFit: 'cover'
            }}
          />
        </div>
      }
    >
      <Loader size={size} {...props} />
    </Suspense>
  );
}

async function Loader({ person, size = 1 }: Props) {
  const photo = await getPhoto(person.id);
  if (photo) {
    return (
      <Debug value={{ photo }}>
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
      </Debug>
    );
  }
  return null;
}
