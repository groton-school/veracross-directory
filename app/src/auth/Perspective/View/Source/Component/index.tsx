'use client';

import { useContext } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import AccordionContext from 'react-bootstrap/AccordionContext';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { HumanReadableText } from '../../../../../Format/HumanReadableText';
import { useBinding } from '../Binding/Context';
import Example from '../Example/Component';
import { useExample } from '../Example/Hooks';
import Property from '../Property/Component';
import { useDefaultProperties } from '../Property/Hooks';
import type Schema from '../Schema';
import { useAutoSave } from './Hooks/AutoSave';

type Props = { viewId: string; source: Schema };

export default function Source({ viewId, source }: Props) {
  const { activeEventKey } = useContext(AccordionContext);
  const expanded = Array.isArray(activeEventKey)
    ? activeEventKey.includes(source.name)
    : activeEventKey === source.name;
  const methods = useForm<Schema>({ defaultValues: source });
  const { register } = methods;

  const {
    map: { [source.name]: { label } = {} }
  } = useBinding();

  useAutoSave({
    viewId,
    sourceName: source.name,
    methods
  });

  const exampleId = useWatch({
    control: methods.control,
    name: 'exampleId'
  });
  const { example } = useExample({ expanded, methods });
  useDefaultProperties({ example, methods });

  return (
    <FormProvider {...methods}>
      <Form>
        <Accordion.Item eventKey={source.name}>
          <Accordion.Header>
            <HumanReadableText humanReadable={label} text={source.name} />
          </Accordion.Header>
          <Accordion.Body>
            <Row>
              <Col sm={5}>
                <Form.Group className="mb-3">
                  <FloatingLabel label="Example ID">
                    <Form.Control
                      {...register('exampleId', { valueAsNumber: true })}
                      placeholder=""
                      type="number"
                    />
                  </FloatingLabel>
                </Form.Group>
                {example &&
                  Object.entries(example).map(([name, example]) => (
                    <Property
                      key={name}
                      property={source.properties[name] || { name }}
                    />
                  ))}
                <hr />
                <p>Unmatched Properties</p>
                {Object.entries(source.properties)
                  .filter(
                    ([name, property]) =>
                      !Object.keys(example || {}).includes(name) && property
                  )
                  .map(([name, property]) => (
                    <Property key={name} property={property!} unmatched />
                  ))}
              </Col>
              <Col sm={7}>
                <Example name={source.name} id={exampleId} />
              </Col>
            </Row>
          </Accordion.Body>
        </Accordion.Item>
      </Form>
    </FormProvider>
  );
}
