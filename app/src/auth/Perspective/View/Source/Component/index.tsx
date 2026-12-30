'use client';

import { HumanReadableText } from '@/Format/HumanReadableText';
import { read } from '@/Person/Actions';
import PersonProvider from '@/Person/Context';
import Person from '@/Person/Schema';
import { useContext, useEffect, useState } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import AccordionContext, {
  AccordionEventKey
} from 'react-bootstrap/AccordionContext';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { useBinding } from '../Binding/Context';
import Example from '../Example/Component';
import { useExample } from '../Example/Hooks';
import Property from '../Property/Component';
import { useDefaultProperties } from '../Property/Hooks';
import type Schema from '../Schema';
import { useAutoSave } from './Hooks/AutoSave';

type Props = { viewId: string; source: Schema };

export default function Source({ viewId, source }: Props) {
  const [person, setPerson] = useState<Person | null>(null);
  const { activeEventKey } = useContext(AccordionContext);
  const expanded = isExpanded(activeEventKey, source);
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

  useEffect(() => {
    if (!exampleId || !expanded) return;
    read(exampleId).then(setPerson);
  }, [exampleId, expanded]);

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
                {person && (
                  <PersonProvider person={person}>
                    <Example
                      name={source.name}
                      id={exampleId}
                      example={example}
                    />
                  </PersonProvider>
                )}
              </Col>
            </Row>
          </Accordion.Body>
        </Accordion.Item>
      </Form>
    </FormProvider>
  );
}
function isExpanded(activeEventKey: AccordionEventKey, source: Schema) {
  return Array.isArray(activeEventKey)
    ? activeEventKey.includes(source.name)
    : activeEventKey === source.name;
}
