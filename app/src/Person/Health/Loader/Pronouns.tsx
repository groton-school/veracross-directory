import { Identifier } from '@/lib/Identifier';
import { read } from '../Actions/read';
import Component from '../Component/Pronouns';

export default async function Pronouns({ id }: Identifier) {
  const response = await read(id);
  if (response?.pronouns) {
    return <Component pronouns={response.pronouns} />;
  }
  return null;
}
