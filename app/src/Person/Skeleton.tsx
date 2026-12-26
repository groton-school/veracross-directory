import { Centered } from '@/Format/Centered';
import { Spinner } from 'react-bootstrap';

export default function Skeleton() {
  return (
    <Centered>
      <Spinner />
    </Centered>
  );
}
