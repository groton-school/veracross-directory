import Scale from '@/Format/Scale';
import { useName } from '@/Name/Context';
import Pronouns from '@/Person/Health/Component/Pronouns';
import NamePronunciation from '@/Person/NamePronunciation/Component';
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';

import './styles.scss';

type Props = { action?: () => void };

export function Name({ action }: Props) {
  const name = useName();
  return (
    <Stack direction="horizontal" gap={2}>
      {action ? (
        <Button onClick={action} className="name p-0" variant="link">
          {name?.formal_name}
        </Button>
      ) : (
        name?.formal_name
      )}
      <Pronouns />
      <Scale size={1.5}>
        <NamePronunciation />
      </Scale>
    </Stack>
  );
}
