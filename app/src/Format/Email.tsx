'use client';

import { useName } from '@/Person/Name/Context';

interface Props {
  email?: string | null;
}

export function Email({ email }: Props) {
  if (!email) return null;

  const name = useName();

  return (
    <div>
      <a
        href={`mailto:${
          name ? `${encodeURIComponent(`"${name.informal_name}"<`)}` : ''
        }${email}${name ? encodeURIComponent('>') : ''}`}
      >
        <code>{email}</code>
      </a>
    </div>
  );
}
