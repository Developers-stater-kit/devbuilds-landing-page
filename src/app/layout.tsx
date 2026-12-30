import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Inter, Kalam } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/studio/site";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

// Only the older pages (/templates, /ui, /about) use these, so they are not preloaded.
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", preload: false });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });
const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-kalam-variable",
  preload: false,
});

const TITLE = "DevBuilds Studio | Websites, apps and automation";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary", title: TITLE, description: SITE_DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
};

/**
 * Marks a first visit to the homepage before anything is painted, so the preloader never
 * flashes in late. Add ?intro=1 to the address to see it again.
 */
const MARK_FIRST_VISIT = `(function(){try{
if(location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var again=new URLSearchParams(location.search).get("intro")==="1";
if(again||!localStorage.getItem("devbuilds-seen"))document.documentElement.dataset.intro="";
localStorage.setItem("devbuilds-seen","1");
}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MARK_FIRST_VISIT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${instrumentSerif.variable} ${geistMono.variable} ${kalam.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
