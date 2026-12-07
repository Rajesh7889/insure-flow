import type { Metadata } from 'next';
import './global.css';
import { AuthProvider } from '@/contexts';

export const metadata: Metadata = {
  title: 'InsureFlow',
  description: 'Insurance claims and approval management platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-300 text-gray-100">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
