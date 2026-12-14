import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'arabic'] });

export const metadata: Metadata = {
  title: 'باب رزق | شغل حقيقي، فرص حقيقية',
  description: 'منصة توظيف مصرية تربط الباحثين عن عمل بالشركات والمؤسسات',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}