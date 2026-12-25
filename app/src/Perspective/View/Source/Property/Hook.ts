'use client';

import { capitalCase } from 'change-case';
import { useEffect } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type Example from '../Example/Schema';
import type Source from '../Schema';

type Options = {
  example: Example | undefined;
  methods: Pick<UseFormReturn<Source>, 'getValues' | 'setValue'>;
};

export function useDefaultProperties({ example, methods }: Options) {
  const { getValues, setValue } = methods;

  useEffect(() => {
    if (!example) return;

    const currentProperties = getValues('properties') || {};

    for (const name of Object.keys(example)) {
      if (!currentProperties[name]?.name) {
        setValue(`properties.${name}.name`, name, { shouldDirty: true });
        setValue(`properties.${name}.label`, capitalCase(name), {
          shouldDirty: true
        });
        setValue(`properties.${name}.visible`, false, { shouldDirty: true });
      }
    }
  }, [example, getValues, setValue]);
}
