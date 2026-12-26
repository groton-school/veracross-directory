import { isNonempty } from '@/lib/Veracross/Empty';
import Health from '../Schema';

type Props = { pronouns: Health['pronouns'] };

export default function Pronouns({ pronouns }: Props) {
  return (
    <>{isNonempty(pronouns) ? <span>({pronouns.description})</span> : null}</>
  );
}
