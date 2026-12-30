'use client';

import { RawJSON } from '@/Format/RawJSON';
import { JSONValue } from '@battis/typescript-tricks';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';

type Props = { example?: JSONValue | object };

export function Fallback({ example }: Props) {
  if (!example) return null;
  if (typeof example !== 'object') return <RawJSON json={example} />;
  if (Array.isArray(example))
    return (
      <>
        {example.map((e) => (
          <Fallback example={e} />
        ))}
      </>
    );
  return (
    <div>
      {Object.entries(example).map(([prop, value]) => (
        <Row>
          <Col>
            <strong>{prop}</strong>
          </Col>
          <Col>
            <RawJSON json={value} />
          </Col>
        </Row>
      ))}
    </div>
  );
}
