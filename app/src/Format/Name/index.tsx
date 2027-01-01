import Pronouns from '@/Person/Health/Component/Pronouns';
import NamePronunciation from '@/Person/NamePronunciation/Component';
import Stack from 'react-bootstrap/Stack';

import './styles.scss';

import { useName } from '@/Person/Name/Context';
import Scale from '../Scale';

export function Name() {
  const name = useName();
  return (
    <Stack direction="horizontal" gap={2}>
      <span className="name">{name?.formal_name}</span>
      <Pronouns />
      <Scale size={1.5}>
        <NamePronunciation />
      </Scale>
    </Stack>
  );
}
