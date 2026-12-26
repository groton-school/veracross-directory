import 'server-only';

import type { User } from '@groton/authjs-veracross-provider';

declare module 'next-auth' {
  interface Session {
    user: User;
  }
}
