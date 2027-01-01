'use client';

import { useSubject } from '@/auth/Perspective/View/Subject/Context';
import { useScale } from '@/Format/Scale';
import { allergies } from '@/Person/Health/Actions/allergies';
import { useEffect, useState } from 'react';
import { HeartPulseFill, JournalText } from 'react-bootstrap-icons';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';
import read from '../Actions/read.boilerplate';
import type Schema from '../Schema.boilerplate';
import { Alert } from './Alert';

import './styles.scss';

import { PlaceholderStyle } from '@/lib/Settings';

export default function Alerts() {
  const scale = useScale();
  const [alerts, setAlerts] = useState<Schema | null | undefined>(undefined);
  const { subject } = useSubject();

  useEffect(() => {
    read(subject).then((alerts) => {
      if (alerts?.medical_alert?.label) {
        allergies(subject).then((allergies) => {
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
  }, [subject]);

  if (alerts === null) return null;

  return (
    <Stack
      direction="horizontal"
      {...(alerts === undefined ? { className: PlaceholderStyle } : {})}
    >
      {alerts ? (
        <>
          <Alert
            alert={alerts.academic_alert}
            icon={<JournalText className="academic-alert" style={scale} />}
          />
          <Alert
            alert={alerts.medical_alert}
            icon={<HeartPulseFill className="medical-alert" style={scale} />}
          />
        </>
      ) : (
        <div className="placeholder" style={scale} />
      )}
    </Stack>
  );
}
