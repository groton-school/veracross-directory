import Perspective from '@/auth/Perspective/Context';
import Session from '@/auth/Session/Context/Loader';
import Skeleton from '@/auth/Session/Context/Skeleton';
import { Bootstrap } from '@groton/nextjs-bootstrap';
import { PortalPage } from '@groton/nextjs-veracross-portal';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Directory',
  description: 'School directories'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          media="screen"
          href={process.env.SCREEN_STYLES}
        />
        <link rel="stylesheet" media="all" href={process.env.ALL_STYLES} />
      </head>
      <body>
        <Suspense fallback={<Skeleton />}>
          <Session>
            <Perspective>
              <PortalPage
                {...(JSON.parse(process.env.PORTAL || 'null') || undefined)}
              >
                {children}
              </PortalPage>
              <Bootstrap />
            </Perspective>
          </Session>
        </Suspense>
      </body>
    </html>
  );
}
