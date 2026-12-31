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
import { allergies } from '@/Person/Health/Actions/allergies';

export default function Alerts() {
  const scale = useScale();
  const [alerts, setAlerts] = useState<Schema | null | undefined>(undefined);
  const { person } = usePerson();

  useEffect(() => {
    read(person).then((alerts) => {
      if (alerts?.medical_alert?.label) {
        allergies(person).then((allergies) => {
          if (!allergies) return;
          if (alerts.medical_alert?.value) {
            setAlerts({
              ...alerts,
              medical_alert: {
                label: alerts.medical_alert?.label || 'Medical Alert',
                value: `<div>${alerts.medical_alert?.value}</div><div><strong>${allergies?.label}</strong> ${allergies.value}</div>`
              }
            });
          } else {
            setAlerts({
              ...alerts,
              medical_alert: allergies
            });
          }
        });
      }
      setAlerts(alerts);
    });
  }, [person]);

  if (alerts === undefined) {
    return <Spinner style={scale} />;
  } else if (alerts) {
    return (
      <Stack direction="horizontal">
        <Alert
          alert={alerts.academic_alert}
          icon={<JournalText className="academic-alert" style={scale} />}
        />
        <Alert
          alert={alerts.medical_alert}
          icon={<HeartPulseFill className="medical-alert" style={scale} />}
        />
      </Stack>
    );
  }
  return null;
}
