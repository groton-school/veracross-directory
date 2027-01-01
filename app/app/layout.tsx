import { PortalPage } from '@groton/nextjs-veracross-portal';
import type { Metadata } from 'next';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './styles.scss';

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
        <PortalPage
          {...(JSON.parse(process.env.PORTAL || 'null') || undefined)}
        >
          {children}
        </PortalPage>
      </body>
    </html>
  );
}
