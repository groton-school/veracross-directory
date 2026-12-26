import { Centered } from '@/Format/Centered';
import { ProgressSpinner } from '@/Format/ProgressSpinner';
import { ProgressBar } from 'react-bootstrap';

export default function Skeleton() {
  return <ProgressSpinner message="Preparing session…" />;
}
