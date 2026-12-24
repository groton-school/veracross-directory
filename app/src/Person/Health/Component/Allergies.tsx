import { isNonempty } from '@/lib/Empty';
import Health from '../Schema';

type Props = { allergies: Health['allergies_symptoms'] };

export default function Allergies({ allergies }: Props) {
  return <>{isNonempty(allergies) ? <div>{allergies}</div> : null}</>;
}
