import { Identifier } from '@/lib/Identifier';
import { read } from '../Actions/read';
import Component from '../Component/Allergies';

export async function Allergies({ id }: Identifier) {
  const response = await read(id);
  if (response?.allergies_symptoms) {
    return <Component allergies={response.allergies_symptoms} />;
  }
  return null;
}
