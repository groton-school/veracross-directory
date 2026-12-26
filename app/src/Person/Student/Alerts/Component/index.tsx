import { useScale } from '@/Format/Scale';
import { Identifier } from '@/lib/Identifier';
import { useEffect, useState } from 'react';
import { Spinner, Stack } from 'react-bootstrap';
import { read } from '../Actions';
import Schema from '../Schema';
import { AcademicAlert } from './AcademicAlert';
import { MedicalAlert } from './MedicalAlert';

export default function Alerts({ id }: Identifier) {
  const scale = useScale();
  const [alerts, setAlerts] = useState<Schema | null | undefined>(undefined);

  useEffect(() => {
    read(id).then(setAlerts);
  }, [id]);

  if (alerts === undefined) {
    return <Spinner style={scale} />;
  } else if (alerts) {
    return (
      <Stack direction="horizontal">
        <AcademicAlert {...alerts} />
        <MedicalAlert {...alerts} />
      </Stack>
    );
  }
  return null;
}
