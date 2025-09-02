'use client';

import { useEffect } from 'react';

export default function SecurityHeader() {
  useEffect(() => {
    // Güvenlik başlıkları ayarla
    const meta = document.createElement('meta');
    meta.httpEquiv = 'Content-Security-Policy';
    meta.content = `
      default-src 'self' https://iltecskpzkpnacdpwhho.supabase.co https://readdy.ai;
      script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com;
      style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net;
      font-src 'self' https://fonts.gstatic.com https://cdn.jsdelivr.net;
      img-src 'self' data: https: blob:;
      connect-src 'self' https://iltecskpzkpnacdpwhho.supabase.co https://readdy.ai;
      frame-src 'self' https://maps.google.com;
    `.replace(/\s+/g, ' ').trim();
    document.head.appendChild(meta);

    // X-Frame-Options
    const frameOptions = document.createElement('meta');
    frameOptions.httpEquiv = 'X-Frame-Options';
    frameOptions.content = 'DENY';
    document.head.appendChild(frameOptions);

    // X-Content-Type-Options
    const contentType = document.createElement('meta');
    contentType.httpEquiv = 'X-Content-Type-Options';
    contentType.content = 'nosniff';
    document.head.appendChild(contentType);

    // Referrer Policy
    const referrer = document.createElement('meta');
    referrer.name = 'referrer';
    referrer.content = 'strict-origin-when-cross-origin';
    document.head.appendChild(referrer);

    // Permissions Policy
    const permissions = document.createElement('meta');
    permissions.httpEquiv = 'Permissions-Policy';
    permissions.content = 'camera=(), microphone=(), geolocation=(self), payment=()';
    document.head.appendChild(permissions);

    return () => {
      // Cleanup
      document.head.removeChild(meta);
      document.head.removeChild(frameOptions);
      document.head.removeChild(contentType);
      document.head.removeChild(referrer);
      document.head.removeChild(permissions);
    };
  }, []);

  return null;
}