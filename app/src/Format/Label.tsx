import { PropsWithChildren } from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';

interface Props extends PropsWithChildren {
  label?: string;
  visible?: boolean | { value: unknown } | null;
  gap?: number;
}

export function Label({ visible = true, gap = 2, label, children }: Props) {
  if (!visible || (typeof visible === 'object' && !visible.value)) return null;

  return (
    <Row className="align-items-start" gap={gap}>
      <Col md={2} className="ms-auto">
        {label}
      </Col>
      <Col className="me-auto">{children}</Col>
    </Row>
  );
}
