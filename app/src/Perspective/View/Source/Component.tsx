'use client';

import { JSONObject } from '@battis/typescript-tricks';
import { FloatingLabel, Form } from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import Property from './Property/Component';
import Schema from './Schema';

type Props = { source: Schema; example?: JSONObject };

export default function Source({ source, example = {} }: Props) {
  const methods = useForm<Schema>({ defaultValues: source });
  const { handleSubmit, register } = methods;
  return (
    <FormProvider {...methods}>
      <Form onSubmit={handleSubmit(console.log)}>
        <h3>{source.name}</h3>
        <Form.Group>
          <FloatingLabel label="example">
            <Form.Control {...register('exampleId')} placeholder="000000" />
          </FloatingLabel>
        </Form.Group>
        {Object.keys(source.properties)
          .filter((name) => !Object.keys(example).includes(name))
          .map((field, i) => (
            <Property key={i} field={source.properties[field]} />
          ))}
        {Object.keys(example).map((name, i) => (
          <Property
            key={i}
            field={source.properties[name] || { name }}
            example={example[name]}
          />
        ))}
      </Form>
    </FormProvider>
  );
}
