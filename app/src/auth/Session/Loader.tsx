import { auth } from '@/auth';
import { unauthorized } from 'next/navigation';
import { PropsWithChildren } from 'react';
import Provider from './Provider';

export default async function Session({ children }: PropsWithChildren) {
  const session = await auth();
  if (session?.user) {
    return <Provider user={session.user}>{children}</Provider>;
  }
  unauthorized();
}
