'use client';

import { useEffect, useState } from 'react';
import { useWatch, type UseFormReturn } from 'react-hook-form';
import type Source from '../Schema';
import { read } from './Actions/read';
import { search } from './Actions/search';
import type Example from './Schema';

type Options = {
  expanded: boolean;
  methods: Pick<UseFormReturn<Source>, 'control'>;
};

export function useExample({ expanded, methods }: Options) {
  const [example, setExample] = useState<Example>();
  const { control } = methods;

  const source = useWatch({ control });

  useEffect(() => {
    if (!expanded) {
      return;
    }

    let canceled = false;

    async function load() {
      if (!source.name || !source.exampleId) return;
      let result = await read(source as Source, source.exampleId);
      if (!result) {
        const [first] = await search(source as Source, 'Clemens');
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
