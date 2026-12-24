import { isNonempty } from '@/lib/Empty';
import Health from '../Schema';

type Props = { pronouns: Health['pronouns'] };

export default function Pronouns({ pronouns }: Props) {
  return (
    <>{isNonempty(pronouns) ? <span>({pronouns.description})</span> : null}</>
  );
}
