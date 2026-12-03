import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import {
  siteMetadata,
  siteViewport,
  organizationJsonLd,
} from "@/config/site";
import "./globals.css";

export const viewport: Viewport = siteViewport;
export const metadata: Metadata = siteMetadata;

const COLOR_SCHEME_INIT_SCRIPT =
  'try{var s=localStorage.getItem("color-scheme");if(s==="dark"){document.querySelectorAll(\'meta[name="color-scheme"]\').forEach(function(m){m.content="dark";});}}catch(e){}';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontVariables} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script
          dangerouslySetInnerHTML={{
            __html: COLOR_SCHEME_INIT_SCRIPT,
          }}
        />
        <link rel="icon" href="/zio/ziotech-favicon.svg?v=2" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico?v=2" sizes="48x48 32x32 16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col justify-between bg-background text-foreground font-sans selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
