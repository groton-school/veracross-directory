import { auth } from '@/auth';
import Perspective from '@/Perspective/Context';
import { impersonationSessionProvider } from '@delegated-token/authjs-veracross-impersonation/consumer/impersonationSessionProvider';
import { Bootstrap } from '@groton/nextjs-bootstrap';
import { PortalPage } from '@groton/nextjs-veracross-portal';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Directory',
  description: 'School directories'
};

impersonationSessionProvider(auth);

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        <Perspective>
          <PortalPage>{children}</PortalPage>
        </Perspective>
        <Bootstrap />
      </body>
    </html>
  );
}
