'use server';

import { Veracross } from '@delegated-token/veracross';
import Alerts from '../Schema';

export async function read(person_id: number): Promise<Alerts | undefined> {
  const response = await Veracross.Data.Academics.StudentAlerts.read({
    person_id
  });
  if (response) {
    const { general_alert: _g, family_alert: _f, ...alerts } = response;
    return alerts;
  }
  return undefined;
}
