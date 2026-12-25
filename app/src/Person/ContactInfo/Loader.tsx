import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';

export default async function ContactInfo({ id }: Identifier) {
  const contactInfo = await read(id);
  if (contactInfo) {
    return (
      <Debug value={{ contactInfo }}>
        <Component contactInfo={contactInfo} />
      </Debug>
    );
  }
  return null;
}
