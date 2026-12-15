import { db } from '@/db';
import { FirestoreAdapter } from '@groton/authjs-firestore-adapter';
import Veracross from '@groton/authjs-veracross-provider';
import NextAuth from 'next-auth';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Veracross],
  adapter: FirestoreAdapter({
    db,
    basePath: 'app/auth',
    password: process.env.AUTH_ENCRYPT_PASSWORD,
    salt: process.env.AUTH_ENCRYPT_SALT
  }),
  debug: process.env.DEBUG === 'true'
});
