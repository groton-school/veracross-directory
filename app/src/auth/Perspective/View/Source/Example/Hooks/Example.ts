'use client';

import type Source from '@/auth/Perspective/View/Source/Schema';
import { create } from '@/Name/Actions/create';
import * as Person from '@/Person/Actions/read';
import Role from '@/Person/Role';
import { useEffect, useState } from 'react';
import { useWatch, type UseFormReturn } from 'react-hook-form';
import { all } from '../../Actions/all.server';
import { lookup } from '../Actions/lookup';
import { read } from '../Actions/read';
import { search } from '../Actions/search';
import type Example from '../Schema';

type Options = {
  expanded: boolean;
  form: Pick<UseFormReturn<Source>, 'control'>;
  role: Role;
};

export function useExample({ expanded, form, role }: Options) {
  const [example, setExample] = useState<Example>();
  const { control } = form;

  const source = useWatch({ control }) as Source;

  useEffect(() => {
    if (!expanded) return;

    let canceled = false;

    async function load() {
      if (!source.name || !source.exampleId) return;

      let result = await read(role, source, source.exampleId);

      if (!result) {
        const query = await lookup(source.exampleId);
        if (query) {
          const [first] = await search(source as Source, query);
          result = first;
        }
      }

      if (!canceled) {
        setExample(result);
      }
    }

    void load();

    return () => {
      canceled = true;
    };
  }, [expanded, source]);

  return { example };
}
