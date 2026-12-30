'use client';

import { useEffect, useState } from 'react';
import { useWatch, type UseFormReturn } from 'react-hook-form';
import type Source from '../Schema';
import { read } from './Actions/read';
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
      const result = await read(source as Source, source.exampleId);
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
