'use client';

import { usePerson } from '@/Person/Context';
import { XProp } from '@/Person/Schema/XProp';

interface Props {
  email?: string | null;
}

export function Email({ email }: Props) {
  const { person } = usePerson();

  if (email) {
    return (
      <div>
        <a
          href={`mailto:${encodeURIComponent(
            `"${person[XProp.InformalName]?.value}"<`
          )}${email}${encodeURIComponent('>')}`}
        >
          <code>{email}</code>
        </a>
      </div>
    );
  }
  return null;
}
