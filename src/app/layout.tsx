import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/app-shell';

export const metadata: Metadata = {
  title: {
    default: 'CNR SEO Audit',
    template: '%s | CNR SEO Audit'
  },
  description: 'Internal technical SEO audit dashboard powered by Screaming Frog crawl exports.',
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
