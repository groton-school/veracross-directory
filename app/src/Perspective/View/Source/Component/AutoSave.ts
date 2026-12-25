'use client';

import { DebounceDelayInMilliseconds } from '@/settings';
import debounce from 'debounce';
import { useEffect, useRef } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import { update } from '../Actions/update';
import type Source from '../Schema';
import { getDirtyValues } from './DirtyValues';

type Options = {
  viewId: string;
  sourceName: string;
  methods: Pick<
    UseFormReturn<Source>,
    'subscribe' | 'getValues' | 'reset' | 'formState'
  >;
  onExampleIdChange: () => void;
};

export function useAutoSave({
  viewId,
  sourceName,
  methods,
  onExampleIdChange
}: Options) {
  const { subscribe, getValues, reset, formState } = methods;

  const dirtyFieldsRef = useRef(formState.dirtyFields);
  dirtyFieldsRef.current = formState.dirtyFields;

  const onExampleIdChangeRef = useRef(onExampleIdChange);
  onExampleIdChangeRef.current = onExampleIdChange;

  useEffect(() => {
    const debouncedUpdate = debounce(async () => {
      const values = getValues();
      const dirty = dirtyFieldsRef.current;
      const patch = getDirtyValues(values, dirty);
      console.log('[autoSave] firing', { dirty, patch });

      if (Object.keys(patch).length === 0) return;

      const updated = await update({
        viewId,
        sourceName,
        patch
      });
      console.log('[autoSave] updated response', updated);

      reset(updated, { keepFieldsRef: true });

      if (patch.exampleId) {
        onExampleIdChangeRef.current();
      }
    }, DebounceDelayInMilliseconds);

    const unsubscribe = subscribe({
      formState: { values: true },
      callback: (data) => {
        console.log('[autoSave] subscribe', data);
        debouncedUpdate();
      }
    });

    return () => {
      unsubscribe();
      debouncedUpdate.clear();
    };
  }, [viewId, sourceName, subscribe, getValues, reset]);
}
