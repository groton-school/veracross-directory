import { signIn } from '@/auth';
import { handlers } from '@groton/authjs-default-signin';

export const { GET } = handlers({ signIn, providerId: 'veracross' });
