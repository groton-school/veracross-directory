'use client';

import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { useFormContext } from 'react-hook-form';
import type Source from '../Schema';
import type Schema from './Schema';

type Props = { property: Schema; unmatched?: boolean };

export default function Property({ property, unmatched = false }: Props) {
  const { register } = useFormContext<Source>();

  return (
    <Form.Group className="mb-2">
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
    </Form.Group>
  );
}
