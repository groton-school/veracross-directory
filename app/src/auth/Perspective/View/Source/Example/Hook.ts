'use client';

import type Source from '@/auth/Perspective/View/Source/Schema';
import { useCallback, useEffect, useState } from 'react';
import type { UseFormGetValues } from 'react-hook-form';
import { read } from './Actions';
import type Example from './Schema';

export function useExample(
  expanded: boolean,
  getValues: UseFormGetValues<Source>
) {
  const [example, setExample] = useState<Example>();
  const [loaded, setLoaded] = useState(false);

  const invalidate = useCallback(() => {
    setLoaded(false);
  }, []);

  useEffect(() => {
    if (!expanded || loaded) {
      return;
    }

    let canceled = false;

    async function load() {
      const result = await read(getValues());
      if (!canceled) {
        setExample(result);
        setLoaded(true);
      }
    }

    void load();

    return () => {
      canceled = true;
    };
  }, [expanded, loaded, getValues]);

  return { example, invalidate };
}
