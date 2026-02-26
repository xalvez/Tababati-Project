import React from 'react';
import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';
import { Toaster } from 'sonner';

import './globals.css';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '700', '800', '900'],
  variable: '--font-tajawal',
});

export const metadata: Metadata = {
  title: 'طبابتي - منصة الرعاية الصحية',
  description: 'منصة طبابتي للرعاية الصحية - إدارة العيادات والمواعيد',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      {/* هنا قمنا بربط الخط بالـ body */}
      <body className={`${tajawal.className} antialiased`}>
        {children}
        <Toaster dir="rtl" position="top-center" richColors />
      </body>
    </html>
  );
}
