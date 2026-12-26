import { Badge } from 'react-bootstrap';

type Props = { name: string; label?: string };

export async function Label({ name, label }: Props) {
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
