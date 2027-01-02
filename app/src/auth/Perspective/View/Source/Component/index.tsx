'use client';

import { useView } from '@/auth/Perspective/View/Context';
import SubjectProvider from '@/auth/Perspective/View/Subject/Context';
import { Subject } from '@/auth/Perspective/View/Subject/Schema.server';
import { HumanReadableText } from '@/Format/HumanReadableText';
import { read } from '@/Person/Actions/read';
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
import { useExample } from '../Example/Hooks/Example';
import Property from '../Property/Component';
import { useDefaultProperties } from '../Property/Hooks/DefaultProperties';
import type Schema from '../Schema';
import { useAutoSave } from './Hooks/AutoSave';

type Props = { source: Schema };

export default function Source({ source }: Props) {
  const {
    map: { [source.name]: { label } = {} }
  } = useBinding();
  const { view } = useView();
  const [subject, setSubject] = useState<Subject | null>(null);

  const { activeEventKey } = useContext(AccordionContext);
  const expanded = isExpanded(activeEventKey, source);

  const form = useForm<Schema>({ defaultValues: source });
  const { register, control, getValues } = form;
  const exampleId = useWatch({ control, name: 'exampleId' });

  useAutoSave({
    viewId: view.id,
    sourceName: source.name,
    form
  });

  const { example } = useExample({ expanded, form, role: view.subject });
  useDefaultProperties({ example, form });

  useEffect(() => {
    if (!exampleId || !expanded) return;
    read(exampleId, getValues()).then(setSubject);
  }, [exampleId, expanded, getValues]);

  return (
    <FormProvider {...form}>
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
                {subject && (
                  <SubjectProvider subject={subject}>
                    <Example
                      name={source.name}
                      id={exampleId}
                      example={example}
                    />
                  </SubjectProvider>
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
