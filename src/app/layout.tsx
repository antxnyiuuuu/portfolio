import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const description = `${profile.role} en ${profile.location}. Core bancario, tarjetas, crédito y plataformas web.`;

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description,
  openGraph: {
    title: profile.name,
    description,
    type: "profile",
    locale: "es_EC",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#11110f" },
  ],
};

const enableRevealScript = "document.documentElement.dataset.js = ''";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: enableRevealScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
