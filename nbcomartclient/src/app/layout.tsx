import "./globals.css";
export const dynamic = 'force-dynamic';
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";
import { GoogleAnalytics } from '@next/third-parties/google';
import { generateSeo } from '@/utils/seo';

export const metadata = generateSeo({
  title: 'NBComart – Nearby Marketplace Community & Smart Stock Management Platform',
  description:
    'NBComart is a nearby marketplace community platform with smart stock management, multivendor support, local buying and selling, inventory tracking, and community engagement tools.',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <Toaster position="top-right" />
      </body>
      <GoogleAnalytics gaId="G-LWPYXX807T" />
    </html>
  );
}