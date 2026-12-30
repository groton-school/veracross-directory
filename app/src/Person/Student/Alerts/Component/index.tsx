'use client';

import { useScale } from '@/Format/Scale';
import { useEffect, useState } from 'react';
import { HeartPulseFill, JournalText } from 'react-bootstrap-icons';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import { read } from '../Actions';
import type Schema from '../Schema';
import { Alert } from './Alert';

import './styles.scss';

import { usePerson } from '@/Person/Context';

export default function Alerts() {
  const scale = useScale();
  const [alerts, setAlerts] = useState<Schema | null | undefined>(undefined);
  const { person } = usePerson();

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
