'use client';

import { User } from '@groton/authjs-veracross-provider';
import { useEffect, useState } from 'react';
import { read } from '../Actions';
import type Schema from '../Schema';

type State =
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'loaded'; value: Schema | null };

export function usePerspective(user: User) {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    setState({ status: 'loading' });

    read(user)
      .then((perspective) => {
        if (!cancelled) {
          setState({ status: 'loaded', value: perspective });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setState({ status: 'error', error });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  return state;
}
