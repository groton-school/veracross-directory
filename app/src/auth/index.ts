import { FirestoreAdapter } from '@groton/authjs-firestore-adapter';
import Veracross, { User } from '@groton/authjs-veracross-provider';
import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: User;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Veracross],
  adapter: FirestoreAdapter({ basePath: 'app/auth' }),
  debug: process.env.DEBUG === 'true'
});
