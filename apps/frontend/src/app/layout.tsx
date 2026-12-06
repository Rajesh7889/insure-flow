import type { Metadata } from 'next';
import './global.css';
import { AppShell } from '@/components';
export const metadata: Metadata = {
  title: 'InsureFlow',
  description: 'Multi-tenant insurance claims and approval management platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
