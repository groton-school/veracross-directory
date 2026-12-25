'use server';

import { PropsWithChildren } from 'react';
import { currentUserPerspective } from '../Actions/currentUserPerspective';
import Provider from './Provider';

export default async function Perspective({ children }: PropsWithChildren) {
  const perspective = await currentUserPerspective();
  if (perspective) {
    return <Provider perspective={perspective}>{children}</Provider>;
  }
  return null;
}
