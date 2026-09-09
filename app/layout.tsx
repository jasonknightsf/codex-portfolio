import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jason Knight Product Design',
  description: 'Jason Knight is a product designer and creative leader based in San Francisco.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
