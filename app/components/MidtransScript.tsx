'use client';

import { useEffect } from 'react';
import Script from 'next/script';

interface MidtransScriptProps {
  clientKey: string;
  isProduction: boolean;
}

export function MidtransScript({ clientKey, isProduction }: MidtransScriptProps) {
  const snapUrl = isProduction
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js";

  return (
    <Script
      src={snapUrl}
      data-client-key={clientKey}
      strategy="lazyOnload"
    />
  );
}
