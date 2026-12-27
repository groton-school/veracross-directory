import { Centered } from '@/Format/Centered';
import Spinner from 'react-bootstrap/Spinner';

export default function Skeleton() {
  return (
    <Centered>
      <Spinner />
    </Centered>
  );
}
