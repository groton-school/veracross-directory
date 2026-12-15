import { Bootstrap } from '@/Components/Utility/Bootstrap';
import type { Metadata } from 'next';
import { Container } from 'react-bootstrap';

export const metadata: Metadata = {
  title: 'Directory',
  description: 'School directories'
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>
        <Container>{children}</Container>
        <Bootstrap />
      </body>
    </html>
  );
}
