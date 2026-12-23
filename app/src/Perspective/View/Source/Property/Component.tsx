'use client';

import { RawJSON } from '@/Format/RawJSON';
import { isEmpty } from '@/lib/isEmpty';
import { isExpanded } from '@/lib/isExpanded';
import { Col, FloatingLabel, Form, InputGroup, Row } from 'react-bootstrap';
import { useFormContext } from 'react-hook-form';
import Source from '../Model';
import Schema from './Schema';

type Props = { field: Schema; example?: unknown };

export default function Property({ field, example }: Props) {
  const { register } = useFormContext<Source>();

  const exampleDescription = isExpanded(example)
    ? example.description
    : example;

  return (
    <Form.Group className="mb-2">
      <Row>
        <Col sm={5}>
          <InputGroup>
            <FloatingLabel label={field.name}>
              <Form.Control
                {...register(`properties.${field.name}.label`)}
                placeholder={field.name}
              />
            </FloatingLabel>
            <InputGroup.Checkbox
              {...register(`properties.${field.name}.visible`)}
            />
          </InputGroup>
        </Col>
        <Col sm={7} className="mt-2">
          {isEmpty(exampleDescription) ? null : (
            <RawJSON json={exampleDescription} />
          )}
        </Col>
      </Row>
    </Form.Group>
  );
}
