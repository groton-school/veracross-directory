'use server';

import { db } from '@/db';
import { Collection } from '@battis/lazy-firestore';
import { requireUnique } from '@battis/lazy-firestore/directives/requireUnique';
import { AdapterAccount } from 'next-auth/adapters';

const accounts = new Collection<AdapterAccount>({
  db,
  path: 'app/auth/accounts'
});

export async function getAccount(userId: string) {
  return requireUnique({
    list: await accounts.list({
      query: (ref) =>
        ref.where('provider', '==', 'veracross').where('userId', '==', userId)
    })
  }).data;
}
