'use client';

import { usePerson } from '@/Person/Context';
import Person from '@/Person/Schema';
import { XProp } from '@/Person/Schema/XProp';

interface Props {
  email?: string | null;
}

export function Email({ email }: Props) {
  let person: Person | undefined = undefined;
  try {
    const ctx = usePerson();
    person = ctx.person;
  } catch (_) {
    // no person provider available
  }
  if (email) {
    return (
      <div>
        <a
          href={`mailto:${encodeURIComponent(
            `"${person && person[XProp.InformalName]?.value}"<`
          )}${email}${encodeURIComponent('>')}`}
        >
          <code>{email}</code>
        </a>
      </div>
    );
  }
  return null;
}
