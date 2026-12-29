'use client';

import { useContext } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import AccordionContext from 'react-bootstrap/AccordionContext';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { FormProvider, useForm } from 'react-hook-form';
import { useExample } from '../Example/Hook';
import Property from '../Property/Component';
import { useDefaultProperties } from '../Property/Hook';
import type Schema from '../Schema';
import { useAutoSave } from './Hook/AutoSave';
import { Label } from './Label';

type Props = { viewId: string; source: Schema };

export default function Source({ viewId, source }: Props) {
  const { activeEventKey } = useContext(AccordionContext);
  const expanded = Array.isArray(activeEventKey)
    ? activeEventKey.includes(source.name)
    : activeEventKey === source.name;

  const methods = useForm<Schema>({ defaultValues: source });
  const { register, getValues } = methods;

  const { example, invalidate } = useExample(expanded, getValues);

  useDefaultProperties({ example, methods });

  useAutoSave({
    viewId,
    sourceName: source.name,
    methods,
    onExampleIdChange: invalidate
  });

  return (
    <FormProvider {...methods}>
      <Form>
        <Accordion.Item eventKey={source.name}>
          <Accordion.Header>
            <Label {...source} />
          </Accordion.Header>
          <Accordion.Body>
            <Form.Group className="col-sm-5 mb-3">
              <FloatingLabel label="Example ID">
                <Form.Control
                  {...register('exampleId', { valueAsNumber: true })}
                  placeholder=""
                  type="number"
                />
              </FloatingLabel>
            </Form.Group>
            {Object.entries(source.properties)
              .filter(
                ([name, property]) =>
                  !Object.keys(example || {}).includes(name) && property
              )
              .map(([name, property]) => (
                <Property key={name} property={property!} unmatched />
              ))}
            {example &&
              Object.entries(example).map(([name, example]) => (
                <Property
                  key={name}
                  property={source.properties[name] || { name }}
                  example={example}
                />
              ))}
          </Accordion.Body>
        </Accordion.Item>
      </Form>
    </FormProvider>
  );
}
