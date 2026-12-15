import { getAlerts } from '@/Actions/getAlerts';
import { Debug } from '@/Components/Utility/Debug';
import { Scaleable } from '@/lib/Styles/scaleTo';
import { Suspense } from 'react';
import { Stack } from 'react-bootstrap';
import { PersonProps } from '../PersonProps';
import { AcademicAlert } from './AcademicAlert';
import { MedicalAlert } from './MedicalAlert';

interface Props extends PersonProps, Scaleable {}

export function Alerts(props: Props) {
  return (
    <Suspense>
      <Loader {...props} />
    </Suspense>
  );
}

async function Loader({ person, size = 1 }: Props) {
  const alerts = await getAlerts(person.id);
  if (alerts.alerts || alerts.health) {
    const { academic_alert, medical_alert } = alerts.alerts || {};
    return (
      <Debug value={{ alerts }}>
        <Stack direction="horizontal">
          <AcademicAlert
            person={person}
            academic_alert={academic_alert}
            size={size}
          />
          <MedicalAlert
            person={person}
            medical_alert={medical_alert}
            health={alerts.health}
            size={size}
          />
        </Stack>
      </Debug>
    );
  }
  return null;
}
