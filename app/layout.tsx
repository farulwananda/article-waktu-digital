import type { Metadata } from 'next';
import { SessionProvider } from 'next-auth/react';
import { ToastProvider } from './components/molecules/ToastProvider';
import { envConfig } from './lib/env';
import { MidtransScript } from './components/MidtransScript';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI SEO Writer - Buat artikel SEO-optimized',
  description: 'Buat konten berkualitas tinggi yang SEO-ready dengan bantuan AI',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isMidtransConfigured = envConfig.midtransClientKey && 
                                envConfig.midtransClientKey !== 'your_midtrans_client_key';

  return (
    <html lang="id">
      <body className="antialiased">
        <SessionProvider>
          <ToastProvider>
            {isMidtransConfigured && envConfig.midtransClientKey && (
              <MidtransScript 
                clientKey={envConfig.midtransClientKey}
                isProduction={envConfig.isMidtransProduction}
              />
            )}
            {children}
          </ToastProvider>
        </SessionProvider>
      </body>
    </html>
  );
}