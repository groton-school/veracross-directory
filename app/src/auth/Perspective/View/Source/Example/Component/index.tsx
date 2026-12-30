'use client';

import { useBinding } from '@/auth/Perspective/View/Source/Binding/Context';
import Scale from '@/Format/Scale';
import { read } from '@/Person/Actions';
import PersonProvider from '@/Person/Context';
import type Person from '@/Person/Schema';
import { useEffect, useState } from 'react';
import Card from 'react-bootstrap/Card';
import Schema from '../Schema';
import { Data } from './Data';

export default function Example({
  name,
  id,
  example
}: {
  name: string;
  id?: number;
  example?: Schema;
}) {
  const [person, setPerson] = useState<Person | null>();

  const { map } = useBinding();
  const { [name]: { component } = {} } = map;

  useEffect(() => {
    if (!component || !id) return;
    read(id).then(setPerson);
  }, [id]);

  if (person) {
    const Component = component;
    return (
      <PersonProvider person={person}>
        <Card>
          {Component && (
            <Card.Header>
              <Scale size={5}>
                <Component />
              </Scale>
            </Card.Header>
          )}
          <Card.Body>
            <Data example={example} />
          </Card.Body>
        </Card>
      </PersonProvider>
    );
  }
  return null;
}
