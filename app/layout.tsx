import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Boxpad — Inbox',
  description: 'A clean, modern email inbox application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
