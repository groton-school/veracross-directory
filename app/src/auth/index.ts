import 'server-only';

import { FirestoreAdapter } from '@groton/authjs-firestore-adapter';
import Veracross from '@groton/authjs-veracross-provider';
import NextAuth from 'next-auth';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Veracross],
  adapter: FirestoreAdapter({ basePath: 'app/auth' }),
  debug: process.env.DEBUG === 'true'
});
