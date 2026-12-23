import { Scaleable } from '@/Format/Scaleable';
import { Stack } from 'react-bootstrap';
import { AcademicAlert } from './AcademicAlert';
import { MedicalAlert } from './MedicalAlert';

type Props = Scaleable & {
  academic_alert?: string | null;
  medical_alert?: string | null;
};

export default function Alerts(props: Props) {
  return (
    <Stack direction="horizontal">
      <AcademicAlert {...props} />
      <MedicalAlert {...props} />
    </Stack>
  );
}
