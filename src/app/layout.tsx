import 'leaflet/dist/leaflet.css'
import "./globals.css";
import { GoogleAnalytics } from '@next/third-parties/google'
import { LocaleProvider } from "@/components/nav/locale-navigation";
import { getLocale } from "@/lib/request-locale";
import { Header } from "@/components/nav/header";
import { Footer } from "@/components/nav/footer";
import { ReactNode } from 'react';

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col font-aptos">
        <LocaleProvider value={locale}>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </LocaleProvider>
        <GoogleAnalytics gaId='G-JQWNNG2LK8' />
      </body>
    </html>
  );
}
