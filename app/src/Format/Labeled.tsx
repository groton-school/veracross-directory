import { PropsWithChildren } from 'react';
import { Col, Row } from 'react-bootstrap';

interface Props extends PropsWithChildren {
  label: string;
  visible?: boolean;
  gap?: number;
}

export function Labeled({ visible = true, gap = 2, label, children }: Props) {
  if (visible) {
    return (
      <Row className="align-items-start" gap={gap}>
        <Col md={2} className="ms-auto">
          {label}
        </Col>
        <Col className="me-auto">{children}</Col>
      </Row>
    );
  }
  return null;
}
