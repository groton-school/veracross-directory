'use client';

import type Source from '@/auth/Perspective/View/Source/Schema';
import { useEffect, useState } from 'react';
import { useWatch, type UseFormReturn } from 'react-hook-form';
import { read } from '../Actions/read';
import { search } from '../Actions/search';
import type Example from '../Schema';

type Options = {
  expanded: boolean;
  form: Pick<UseFormReturn<Source>, 'control'>;
};

export function useExample({ expanded, form }: Options) {
  const [example, setExample] = useState<Example>();
  const { control } = form;

  const source = useWatch({ control });

  useEffect(() => {
    if (!expanded) return;

    let canceled = false;

    async function load() {
      if (!source.name || !source.exampleId) return;
      let result = await read(source as Source, source.exampleId);
      if (!result) {
        // TODO handle actual example query values
        const [first] = await search(source as Source, 'aber');
        result = first;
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
