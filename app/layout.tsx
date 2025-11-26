import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SS Heavy Equipments - Authorized CASE Construction Equipment Dealer',
  description: 'SS Heavy Equipments Pvt. Ltd. - Your trusted CASE construction equipment dealer in Maharashtra. Sales, service, and genuine parts for backhoes, loaders, excavators, and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
