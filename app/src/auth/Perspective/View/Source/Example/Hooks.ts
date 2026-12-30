'use client';

import { useEffect, useState } from 'react';
import { useWatch, type UseFormReturn } from 'react-hook-form';
import type Source from '../Schema';
import { read } from './Actions/read';
import type Example from './Schema';

type Options = {
  expanded: boolean;
  methods: Pick<UseFormReturn<Source>, 'control' | 'getValues'>;
};

export function useExample({ expanded, methods }: Options) {
  const [example, setExample] = useState<Example>();
  const { control, getValues } = methods;

  const id = useWatch({ control, name: 'exampleId' });

  useEffect(() => {
    if (!expanded) {
      return;
    }

    let canceled = false;

    async function load() {
      if (!id) return;
      const result = await read(getValues(), id);
      if (!canceled) {
        setExample(result);
      }
    }

    void load();

    return () => {
      canceled = true;
    };
  }, [expanded, id, getValues]);

  return { example };
}
