import { Debug } from '@/Format/Debug';
import { Identifier } from '@/lib/Identifier';
import { read } from './Actions/read';
import Component from './Component';
import { Properties } from './Properties';

export default async function ContactInfo({
  id,
  ...props
}: Identifier & Properties) {
  const contactInfo = await read(id);
  if (contactInfo) {
    return (
      <Debug value={{ contactInfo }}>
        <Component contactInfo={contactInfo} {...props} />
      </Debug>
    );
  }
  return null;
}
