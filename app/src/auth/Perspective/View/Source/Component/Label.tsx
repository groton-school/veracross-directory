'use client';

import { useEffect, useState } from 'react';
import Badge from 'react-bootstrap/Badge';
import { label as getLabel } from '../Actions/label';

type Props = { name: string; label?: string | null };

export function Label({ name, label: provided }: Props) {
  const [label, setLabel] = useState<string | null | undefined>(provided);

  useEffect(() => {
    if (!provided) {
      getLabel(name).then(setLabel);
    }
  }, [name, provided]);

  if (label) {
    return (
      <div className="d-flex justify-content-between align-items-center w-100 me-3">
        <span>{label}</span>
        <Badge>{name}</Badge>
      </div>
    );
  }
  return <>{name}</>;
}
