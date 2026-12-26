import { Centered } from '@/Format/Centered';
import { ProgressBar } from 'react-bootstrap';

export default function Skeleton() {
  return (
    <Centered>
      <ProgressBar animated />
      <p>Preparing authorization…</p>
    </Centered>
  );
}
