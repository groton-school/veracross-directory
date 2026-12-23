import { read as readStudent } from '@/Person/Student/Actions/read';
import { read as readAlerts } from '@/Person/Student/Alerts/Actions/read';

export const mapping: Record<
  string,
  (id: number) => Promise<object | undefined>
> = {
  'students:list': readStudent,
  'academics.student_alerts:list': readAlerts
};
