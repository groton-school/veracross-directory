'use client';

import { read as readExample } from '@/auth/Perspective/View/Source/Example/Actions/read';
import { read } from '@/Person/Actions';
import PersonProvider from '@/Person/Context';
import type Person from '@/Person/Schema';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useBinding } from '../../Binding/Context';
import Source from '../../Schema';
import Schema from '../Schema';
import { Fallback } from './Fallback';

export default function Example({ name, id }: { name: string; id?: number }) {
  const [person, setPerson] = useState<Person | null>();
  const [example, setExample] = useState<Schema>(undefined);

  const { map } = useBinding();
  const { [name]: { component } = {} } = map;

  const { getValues } = useForm<Source>();

  useEffect(() => {
    if (!component || !id) return;
    read(id).then(setPerson);
  }, [id]);

  useEffect(() => {
    readExample(getValues(), id).then(setExample);
  });

  if (person) {
    const Component = component;
    return (
      <PersonProvider person={person}>
        {Component && <Component person={person} />}
        <Fallback example={example} />
      </PersonProvider>
    );
  }
  return null;
}
