'use client';

import { useScale } from '@/Format/Scale';
import type { PropsWithPerson } from '@/Person/Schema';
import { useEffect, useState } from 'react';
import { HeartPulseFill, JournalText } from 'react-bootstrap-icons';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { read } from '../Actions';
import type Schema from '../Schema';
import { Alert } from './Alert';

import './styles.scss';

export default function Alerts({ person }: PropsWithPerson) {
  const scale = useScale();
  const [alerts, setAlerts] = useState<Schema | null | undefined>(undefined);

  useEffect(() => {
    read(person).then(setAlerts);
  }, [person]);

  if (alerts === undefined) {
    return <Spinner style={scale} />;
  } else if (alerts) {
    return (
      <Stack direction="horizontal">
        <Alert
          alert={alerts.academic_alert?.value}
          icon={<JournalText className="academic-alert" style={scale} />}
        />
        <Alert
          alert={alerts.medical_alert?.value}
          icon={<HeartPulseFill className="medical-alert" style={scale} />}
        />
      </Stack>
    );
  }
  return null;
}
