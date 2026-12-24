'use client';

import { useContext, useEffect, useState } from 'react';
import {
  Accordion,
  AccordionContext,
  FloatingLabel,
  Form
} from 'react-bootstrap';
import { FormProvider, useForm } from 'react-hook-form';
import { read } from './Example/Actions/read';
import Example from './Example/Schema';
import Property from './Property/Component';
import Schema from './Schema';

type Props = { source: Schema };

export default function Source({ source }: Props) {
  const { activeEventKey } = useContext(AccordionContext);
  const expanded = Array.isArray(activeEventKey)
    ? activeEventKey.includes(source.name)
    : activeEventKey === source.name;
  const [example, setExample] = useState<Example>();
  const [loaded, setLoaded] = useState(false);

  const methods = useForm<Schema>({ defaultValues: source });
  const { handleSubmit, register } = methods;

  useEffect(() => {
    if (!expanded || loaded) {
      return;
    }

    let canceled = false;

    async function load() {
      const result = await read(source);
      if (!canceled) {
        setExample(result);
        setLoaded(true);
      }
    }

    void load();

    return () => {
      canceled = true;
    };
  }, [expanded, loaded, source]);

  return (
    <FormProvider {...methods}>
      <Form onSubmit={handleSubmit(console.log)}>
        <Accordion.Item eventKey={source.name}>
          <Accordion.Header>{source.name}</Accordion.Header>
          <Accordion.Body>
            <Form.Group className="col-sm-5 mb-3">
              <FloatingLabel label="example ID">
                <Form.Control {...register('exampleId')} placeholder="" />
              </FloatingLabel>
            </Form.Group>
            {Object.entries(source.properties)
              .filter(([name]) => !Object.keys(example || {}).includes(name))
              .map(([_, property], i) => (
                <Property key={i} property={property} unmatched />
              ))}
            {example
              ? Object.entries(example).map(([name, example], i) => (
                  <Property
                    key={i}
                    property={source.properties[name] || { name }}
                    example={example}
                  />
                ))
              : null}
          </Accordion.Body>
        </Accordion.Item>
      </Form>
    </FormProvider>
  );
}
