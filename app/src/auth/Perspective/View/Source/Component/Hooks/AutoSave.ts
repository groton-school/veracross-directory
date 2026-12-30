'use client';

import { DebounceDelayInMilliseconds } from '@/lib/Settings';
import debounce from 'debounce';
import { useEffect, useRef } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { update } from '../../Actions/update';
import type Source from '../../Schema';
import { getDirtyValues } from './DirtyValues';

type Options = {
  viewId: string;
  sourceName: string;
  methods: Pick<
    UseFormReturn<Source>,
    'subscribe' | 'getValues' | 'reset' | 'formState'
  >;
};

export function useAutoSave({ viewId, sourceName, methods }: Options) {
  const { subscribe, getValues, reset, formState } = methods;

  const dirtyFieldsRef = useRef(formState.dirtyFields);
  dirtyFieldsRef.current = formState.dirtyFields;

  useEffect(() => {
    const debouncedUpdate = debounce(async () => {
      const patch = getDirtyValues(getValues(), dirtyFieldsRef.current);

      if (Object.keys(patch).length === 0) return;

      const updated = await update({
        viewId,
        sourceName,
        patch
      });

      reset(updated, { keepFieldsRef: true });
    }, DebounceDelayInMilliseconds);

    const unsubscribe = subscribe({
      formState: { values: true },
      callback: () => {
        debouncedUpdate();
      }
    });

    return () => {
      unsubscribe();
      debouncedUpdate.clear();
    };
  }, [viewId, sourceName, subscribe, getValues, reset]);
}
