'use client';

import Badge from 'react-bootstrap/Badge';

type Props = { text: string; humanReadable?: string | null };

export function HumanReadableText({ text, humanReadable }: Props) {
  if (!humanReadable) return <>{text}</>;

  return (
    <div className="d-flex justify-content-between align-items-center w-100 me-3">
      <span>{humanReadable}</span>
      <Badge>{text}</Badge>
    </div>
  );
  return <>{text}</>;
}
