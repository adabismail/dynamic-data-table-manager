import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { StoreProvider } from '@/app/store/provider';
import ThemeRegistry from '@/app/components/ThemeRegistry';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dynamic Data Table Manager',
  description: 'A Next.js, Redux, and MUI data table.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>
          {/* ThemeRegistry must be inside StoreProvider so it can access the 'ui' slice */}
          <ThemeRegistry>{children}</ThemeRegistry>
        </StoreProvider>
      </body>
    </html>
  );
}