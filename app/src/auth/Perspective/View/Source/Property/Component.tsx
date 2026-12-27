'use client';

import { RawJSON } from '@/Format/RawJSON';
import { isEmpty } from '@/lib/Veracross/Empty';
import { isExpanded } from '@/lib/Veracross/Expanded';
import { isPersonRef } from '@/lib/Veracross/PersonRef';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { useFormContext } from 'react-hook-form';
import type Source from '../Schema';
import type Schema from './Schema';

type Props = { property: Schema; example?: unknown; unmatched?: boolean };

export default function Property({
  property,
  example,
  unmatched = false
}: Props) {
  const { register } = useFormContext<Source>();

  const value = isExpanded(example)
    ? example.description
    : isPersonRef(example)
      ? example.name
      : example;

  return (
    <Form.Group className="mb-2">
      <Row>
        <Col sm={5}>
          <InputGroup>
            <FloatingLabel
              label={unmatched ? <del>{property.name}</del> : property.name}
            >
              <Form.Control
                {...register(`properties.${property.name}.label`)}
                placeholder={property.name}
              />
            </FloatingLabel>
            <InputGroup.Checkbox
              {...register(`properties.${property.name}.visible`)}
            />
          </InputGroup>
        </Col>
        <Col sm={7} className="mt-2">
          {isEmpty(value) ? null : <RawJSON json={value} />}
        </Col>
      </Row>
    </Form.Group>
  );
}
