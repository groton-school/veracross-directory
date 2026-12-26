import { User } from '@groton/authjs-veracross-provider';
import { unauthorized } from 'next/navigation';
import { PropsWithChildren } from 'react';
import Provider from '../Provider';
import { read } from './Actions';

type Props = { user: User } & PropsWithChildren;

export default async function Perspective({ user, children }: Props) {
  const perspective = await read(user);
  console.log({ perspective });
  if (perspective) {
    return <Provider perspective={perspective}>{children}</Provider>;
  }
  return unauthorized();
}
