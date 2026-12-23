import { read as readPerson } from '@/Person/Actions/read';
import { read as readAlerts } from '@/Person/Alerts/Actions/read';
import { JSONObject } from '@battis/typescript-tricks';

export const mapping: Record<string, (id: number) => Promise<JSONObject>> = {
  'students:list': readPerson,
  'academics.student_alerts:list': readAlerts
};
