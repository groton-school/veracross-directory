import { Firestore } from '@google-cloud/firestore';

export const db = new Firestore({ databaseId: process.env.DATABASE_ID });
