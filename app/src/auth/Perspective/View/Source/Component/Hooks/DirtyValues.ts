'use client';

import { UpdateData } from '@google-cloud/firestore';
import type { FieldNamesMarkedBoolean } from 'react-hook-form';

export function getDirtyValues<T extends object>(
  values: T,
  dirtyFields: FieldNamesMarkedBoolean<T>
): UpdateData<T> {
  const result: Record<string, unknown> = {};

  function extract(value: unknown, dirty: unknown, path = ''): void {
    if (dirty === true) {
      result[path] = value;
      return;
    }

    if (!dirty || typeof dirty !== 'object') return;

    for (const [key, marked] of Object.entries(dirty)) {
      const nextPath = path ? `${path}.${key}` : key;

      extract((value as Record<string, unknown>)?.[key], marked, nextPath);
    }
  }

  extract(values, dirtyFields);

  return result as UpdateData<T>;
}
