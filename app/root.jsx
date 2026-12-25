import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';
import { kenali } from './isi/alamat.js';
import gaegu from './gaya/font/gaegu-700.woff2?url';
import andika from './gaya/font/andika-400.woff2?url';
import './gaya/dasar.css';

export function Layout({ children }) {
  const { bahasa } = kenali(useLocation().pathname);
  return (
    <html lang={bahasa} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#141312" />
        <meta name="color-scheme" content="dark" />
        <Meta />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/ikon-180.png" />
        <link rel="preload" href={gaegu} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={andika} as="font" type="font/woff2" crossOrigin="anonymous" />
        <Links />
        <script src="/awal.js" />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
